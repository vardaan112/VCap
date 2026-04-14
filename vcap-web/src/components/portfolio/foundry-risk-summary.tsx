"use client";

import type { ReactNode } from "react";

/**
 * Lightweight inline **bold** for ontology / LLM strings (no full markdown deps).
 */
function inlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]*\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function normalizeNewlines(s: string): string {
  return s.replace(/\r\n/g, "\n").trim();
}

/** Split "1. **Section title** … 2. **Next** …" (same line or across newlines). */
function splitNumberedSections(raw: string): string[] {
  const t = normalizeNewlines(raw);
  return t.split(/(?=\d+\.\s+\*\*)/).map((s) => s.trim()).filter(Boolean);
}

/** Sub-blocks like **Facts:** ... **Interpretation:** ... */
function parseLabeledBlocks(body: string): { label: string; text: string }[] {
  const re = /\*\*([^*]+?):\*\*/g;
  const matches: RegExpExecArray[] = [];
  let m: RegExpExecArray | null;
  re.lastIndex = 0;
  while ((m = re.exec(body)) !== null) {
    matches.push(m);
  }
  if (matches.length === 0) {
    return [{ label: "", text: body.trim() }];
  }
  const blocks: { label: string; text: string }[] = [];
  for (let i = 0; i < matches.length; i++) {
    const start = (matches[i].index ?? 0) + matches[i][0].length;
    const end =
      i + 1 < matches.length ? (matches[i + 1].index ?? body.length) : body.length;
    blocks.push({
      label: matches[i][1].trim(),
      text: body.slice(start, end).trim(),
    });
  }
  return blocks;
}

function stripDuplicateTitlePrefix(body: string, sectionTitle: string): string {
  const t = sectionTitle.replace(/\s+/g, " ").trim();
  const dup = new RegExp(
    `^\\*\\*${escapeRegExp(t)}\\*\\*\\s*`,
    "i"
  );
  return body.replace(dup, "").trim();
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function FoundryRiskSummaryBody({ text }: { text: string }) {
  const raw = normalizeNewlines(text);
  if (!raw) return null;

  const sections = splitNumberedSections(raw);
  const looksNumbered = sections.some((s) => /^\d+\.\s+\*\*/.test(s));

  if (!looksNumbered) {
    return (
      <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
        {raw.split(/\n\n+/).map((para, i) => (
          <p key={i}>{inlineBold(para.trim())}</p>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {sections.map((section, si) => {
        const headerMatch = section.match(/^(\d+)\.\s*\*\*([^*]+)\*\*\s*([\s\S]*)$/);
        if (!headerMatch) {
          return (
            <p key={si} className="text-sm leading-relaxed text-foreground/90">
              {inlineBold(section)}
            </p>
          );
        }
        const [, , headingRaw, restRaw] = headerMatch;
        const heading = headingRaw.trim();
        let body = stripDuplicateTitlePrefix(restRaw ?? "", heading);
        body = body.replace(/^\*\*\s*/, "").trim();
        const blocks = parseLabeledBlocks(body);

        return (
          <div
            key={si}
            className="rounded-lg border border-border/50 bg-muted/15 px-4 py-3"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              {heading}
            </p>
            <div className="mt-3 space-y-4">
              {blocks.map((b, bi) => (
                <div key={bi}>
                  {b.label ? (
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      {b.label}
                    </p>
                  ) : null}
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                    {inlineBold(b.text)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
