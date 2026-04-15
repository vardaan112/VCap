import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Assets } from './Assets.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from '@osdk/client';
export declare namespace GeopoliticalEventSignals {
    type PropertyKeys = 'summary' | 'country' | 'eventClass' | 'eventCount' | 'geoSignalId' | 'severityScore' | 'avgTone' | 'sourceUrl' | 'mentionCount' | 'sourceProvider' | 'assetId' | 'gdeltTheme' | 'lookbackWindow';
    interface Links {
        readonly asset: $SingleLinkAccessor<Assets>;
    }
    interface Props {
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
         *   display name: 'Avg Tone'
         */
        readonly avgTone: $PropType['double'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Country'
         */
        readonly country: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Event Class'
         */
        readonly eventClass: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Event Count'
         */
        readonly eventCount: $PropType['integer'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Gdelt Theme'
         */
        readonly gdeltTheme: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Geo Signal Id'
         */
        readonly geoSignalId: $PropType['string'];
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Lookback Window'
         */
        readonly lookbackWindow: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Mention Count'
         */
        readonly mentionCount: $PropType['integer'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Severity Score'
         */
        readonly severityScore: $PropType['integer'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Source Provider'
         */
        readonly sourceProvider: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Source Url'
         */
        readonly sourceUrl: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Summary'
         */
        readonly summary: $PropType['string'] | undefined;
    }
    type StrictProps = Props;
    interface ObjectSet extends $ObjectSet<GeopoliticalEventSignals, GeopoliticalEventSignals.ObjectSet> {
    }
    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof GeopoliticalEventSignals.Props = keyof GeopoliticalEventSignals.Props> = $Osdk.Instance<GeopoliticalEventSignals, OPTIONS, K>;
    /** @deprecated use OsdkInstance */
    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof GeopoliticalEventSignals.Props = keyof GeopoliticalEventSignals.Props> = OsdkInstance<OPTIONS, K>;
}
export interface GeopoliticalEventSignals extends $ObjectTypeDefinition {
    osdkMetadata: typeof $osdkMetadata;
    type: 'object';
    apiName: 'GeopoliticalEventSignals';
    __DefinitionMetadata?: {
        objectSet: GeopoliticalEventSignals.ObjectSet;
        props: GeopoliticalEventSignals.Props;
        linksType: GeopoliticalEventSignals.Links;
        strictProps: GeopoliticalEventSignals.StrictProps;
        apiName: 'GeopoliticalEventSignals';
        description: '';
        displayName: 'Geopolitical Event Signals';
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
        };
        pluralDisplayName: 'Geopolitical Event Signals';
        primaryKeyApiName: 'geoSignalId';
        primaryKeyType: 'string';
        properties: {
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
             *   display name: 'Avg Tone'
             */
            avgTone: $PropertyDef<'double', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Country'
             */
            country: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Event Class'
             */
            eventClass: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Event Count'
             */
            eventCount: $PropertyDef<'integer', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Gdelt Theme'
             */
            gdeltTheme: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Geo Signal Id'
             */
            geoSignalId: $PropertyDef<'string', 'non-nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Lookback Window'
             */
            lookbackWindow: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Mention Count'
             */
            mentionCount: $PropertyDef<'integer', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Severity Score'
             */
            severityScore: $PropertyDef<'integer', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Source Provider'
             */
            sourceProvider: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Source Url'
             */
            sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Summary'
             */
            summary: $PropertyDef<'string', 'nullable', 'single'>;
        };
        rid: 'ri.ontology.main.object-type.d35c1b55-96f2-499a-95b0-43f9284f1d9f';
        status: 'EXPERIMENTAL';
        titleProperty: 'eventClass';
        type: 'object';
        visibility: 'NORMAL';
    };
}
export declare const GeopoliticalEventSignals: GeopoliticalEventSignals;
