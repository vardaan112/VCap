"use client";

import { AipAgents } from "@osdk/foundry";
import type {
  BlockingContinueSessionRequest,
  CreateSessionRequest,
  ParameterId,
  ParameterValue,
  Session,
  SessionExchangeResult,
  SessionRid,
  AgentRid,
  AgentVersionString,
} from "@osdk/foundry.aipagents";
import { PalantirApiError } from "@osdk/shared.net.errors";
import { getFoundryClient } from "@/lib/foundry/client";
import {
  getAipAgentsPreviewQuery,
  getOptionalAipAgentVersionString,
} from "@/lib/foundry/config";

export type CopilotPageContext = {
  assetId?: string;
  assetName?: string;
};

/** String application variables for AIP Agent Studio (must match configured ParameterIds). */
export function stringParameterValue(value: string): Extract<ParameterValue, { type: "string" }> {
  return { type: "string", value };
}

/**
 * Merge optional page context and caller `parameterInputs` into AIP `parameterInputs`.
 * Only string values are forwarded (SDK contract).
 */
export function mergeCopilotParameterInputs(
  pageContext: CopilotPageContext | undefined,
  parameterInputs?: Record<string, unknown>
): Record<ParameterId, ParameterValue> {
  const out: Record<string, ParameterValue> = {};

  if (pageContext?.assetId) {
    out.assetId = stringParameterValue(pageContext.assetId);
  }
  if (pageContext?.assetName) {
    out.assetName = stringParameterValue(pageContext.assetName);
  }
  if (parameterInputs) {
    for (const [k, v] of Object.entries(parameterInputs)) {
      if (typeof v === "string") {
        out[k] = stringParameterValue(v);
      }
    }
  }

  return out as Record<ParameterId, ParameterValue>;
}

function buildCreateSessionRequestBody(): CreateSessionRequest {
  const version = getOptionalAipAgentVersionString();
  if (!version) {
    return {};
  }
  return { agentVersion: version as AgentVersionString };
}

function logPalantirStyleError(scope: string, err: unknown): void {
  if (err instanceof PalantirApiError) {
    console.error(`[Foundry AIP Agents] ${scope}`, {
      message: err.message,
      errorName: err.errorName,
      errorCode: err.errorCode,
      errorDescription: err.errorDescription,
      statusCode: err.statusCode,
      errorInstanceId: err.errorInstanceId,
      parameters: err.parameters,
    });
    return;
  }
  console.error(`[Foundry AIP Agents] ${scope}`, err);
}

const previewQuery = () => getAipAgentsPreviewQuery();

/**
 * Create session only (no user message). Uses OSDK + `preview` query (required for v2 preview API).
 */
export async function createAgentSession(agentRid: string): Promise<Session> {
  const client = getFoundryClient();
  const body = buildCreateSessionRequestBody();
  try {
    return await AipAgents.Sessions.create(
      client,
      agentRid as AgentRid,
      body,
      previewQuery()
    );
  } catch (e) {
    logPalantirStyleError("createAgentSession", e);
    throw e;
  }
}

/**
 * Send the user turn via OSDK — same stack path Agent Studio expects. Response fetch/parse may still
 * fail through the Next `/__foundry` proxy (e.g. 500/HTML); check console for `[Foundry AIP Agents]`.
 */
export async function continueAgentSessionBlocking(
  agentRid: string,
  sessionRid: string,
  message: string,
  parameterInputs?: Record<ParameterId, ParameterValue>
): Promise<SessionExchangeResult> {
  const client = getFoundryClient();
  const body: BlockingContinueSessionRequest = {
    userInput: { text: message },
    parameterInputs: parameterInputs ?? {},
  };
  try {
    return await AipAgents.Sessions.blockingContinue(
      client,
      agentRid as AgentRid,
      sessionRid as SessionRid,
      body,
      previewQuery()
    );
  } catch (e) {
    logPalantirStyleError("blockingContinue", e);
    throw e;
  }
}

export async function continueAgentSessionStreaming(
  agentRid: string,
  sessionRid: string,
  message: string,
  parameterInputs?: Record<ParameterId, ParameterValue>
): Promise<Response> {
  const client = getFoundryClient();
  try {
    return await AipAgents.Sessions.streamingContinue(
      client,
      agentRid as AgentRid,
      sessionRid as SessionRid,
      {
        userInput: { text: message },
        parameterInputs: parameterInputs ?? {},
      },
      previewQuery()
    );
  } catch (e) {
    logPalantirStyleError("streamingContinue", e);
    throw e;
  }
}
