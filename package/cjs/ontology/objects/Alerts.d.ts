import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Assets } from './Assets.js';
import type { Recommendations } from './Recommendations.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from '@osdk/client';
export declare namespace Alerts {
    type PropertyKeys = 'severity' | 'alertType' | 'confidence' | 'sourceRecordId' | 'createdAt' | 'timeHorizon' | 'portfolioId' | 'sourceDataset' | 'assetId' | 'alertId' | 'impactEstimate' | 'headline' | 'status';
    interface Links {
        readonly asset: $SingleLinkAccessor<Assets>;
        readonly recommendations: Recommendations.ObjectSet;
    }
    interface Props {
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Alert Id'
         */
        readonly alertId: $PropType['string'];
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Alert Type'
         */
        readonly alertType: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Asset Id'
         */
        readonly assetId: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Confidence'
         */
        readonly confidence: $PropType['double'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Created At'
         */
        readonly createdAt: $PropType['datetime'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Headline'
         */
        readonly headline: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Impact Estimate'
         */
        readonly impactEstimate: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Portfolio Id'
         */
        readonly portfolioId: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Severity'
         */
        readonly severity: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Source Dataset'
         */
        readonly sourceDataset: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Source Record Id'
         */
        readonly sourceRecordId: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Status'
         */
        readonly status: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Time Horizon'
         */
        readonly timeHorizon: $PropType['string'] | undefined;
    }
    type StrictProps = Props;
    interface ObjectSet extends $ObjectSet<Alerts, Alerts.ObjectSet> {
    }
    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof Alerts.Props = keyof Alerts.Props> = $Osdk.Instance<Alerts, OPTIONS, K>;
    /** @deprecated use OsdkInstance */
    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof Alerts.Props = keyof Alerts.Props> = OsdkInstance<OPTIONS, K>;
}
export interface Alerts extends $ObjectTypeDefinition {
    osdkMetadata: typeof $osdkMetadata;
    type: 'object';
    apiName: 'Alerts';
    __DefinitionMetadata?: {
        objectSet: Alerts.ObjectSet;
        props: Alerts.Props;
        linksType: Alerts.Links;
        strictProps: Alerts.StrictProps;
        apiName: 'Alerts';
        description: '';
        displayName: 'Alerts';
        icon: {
            type: 'blueprint';
            color: '#4C90F0';
            name: 'cube';
        };
        implements: [];
        interfaceMap: {};
        inverseInterfaceMap: {};
        links: {
            asset: $ObjectMetadata.Link<Assets, false>;
            recommendations: $ObjectMetadata.Link<Recommendations, true>;
        };
        pluralDisplayName: 'Alerts';
        primaryKeyApiName: 'alertId';
        primaryKeyType: 'string';
        properties: {
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Alert Id'
             */
            alertId: $PropertyDef<'string', 'non-nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Alert Type'
             */
            alertType: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Asset Id'
             */
            assetId: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Confidence'
             */
            confidence: $PropertyDef<'double', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Created At'
             */
            createdAt: $PropertyDef<'datetime', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Headline'
             */
            headline: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Impact Estimate'
             */
            impactEstimate: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Portfolio Id'
             */
            portfolioId: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Severity'
             */
            severity: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Source Dataset'
             */
            sourceDataset: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Source Record Id'
             */
            sourceRecordId: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Status'
             */
            status: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Time Horizon'
             */
            timeHorizon: $PropertyDef<'string', 'nullable', 'single'>;
        };
        rid: 'ri.ontology.main.object-type.8e65e746-6a66-444b-a83f-8dec4faa057d';
        status: 'EXPERIMENTAL';
        titleProperty: 'headline';
        type: 'object';
        visibility: 'NORMAL';
    };
}
export declare const Alerts: Alerts;
