import type { QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Assets } from '../objects/Assets.js';
export declare namespace assetRiskSumary {
    interface Signature {
        (query: assetRiskSumary.Parameters): Promise<assetRiskSumary.ReturnType>;
    }
    interface Parameters {
        /**
         * (no ontology metadata)
         */
        readonly asset: QueryParam.ObjectType<Assets>;
    }
    type ReturnType = QueryResult.PrimitiveType<'string'>;
}
export interface assetRiskSumary extends QueryDefinition<assetRiskSumary.Signature>, VersionBound<$ExpectedClientVersion> {
    __DefinitionMetadata?: {
        apiName: 'assetRiskSumary';
        displayName: 'AssetRiskSumary';
        rid: 'ri.function-registry.main.function.0c6bf6c8-6e48-4d5a-90ae-c16a101bbb16';
        type: 'query';
        version: '1.1.0';
        isFixedVersion: false;
        parameters: {
            /**
             * (no ontology metadata)
             */
            asset: {
                description: '';
                nullable: false;
                object: 'Assets';
                type: 'object';
                __OsdkTargetType?: Assets;
            };
        };
        output: {
            nullable: false;
            type: 'string';
        };
        signature: assetRiskSumary.Signature;
    };
    apiName: 'assetRiskSumary';
    type: 'query';
    version: '1.1.0';
    osdkMetadata: typeof $osdkMetadata;
}
export declare const assetRiskSumary: assetRiskSumary;
