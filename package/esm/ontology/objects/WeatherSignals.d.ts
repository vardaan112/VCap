import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Assets } from './Assets.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from '@osdk/client';
export declare namespace WeatherSignals {
    type PropertyKeys = 'summary' | 'country' | 'forecastWindow' | 'hazardType' | 'severityScore' | 'sourceUrl' | 'sourceProvider' | 'assetId' | 'signalDate' | 'weatherSignalId' | 'precipitationMm' | 'temperatureMaxC' | 'region' | 'windMaxKph';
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
         *   display name: 'Country'
         */
        readonly country: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Forecast Window'
         */
        readonly forecastWindow: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Hazard Type'
         */
        readonly hazardType: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Precipitation Mm'
         */
        readonly precipitationMm: $PropType['double'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Region'
         */
        readonly region: $PropType['string'] | undefined;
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
         *   display name: 'Signal Date'
         */
        readonly signalDate: $PropType['datetime'] | undefined;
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
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Temperature Max C'
         */
        readonly temperatureMaxC: $PropType['double'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Weather Signal Id'
         */
        readonly weatherSignalId: $PropType['string'];
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Wind Max Kph'
         */
        readonly windMaxKph: $PropType['double'] | undefined;
    }
    type StrictProps = Props;
    interface ObjectSet extends $ObjectSet<WeatherSignals, WeatherSignals.ObjectSet> {
    }
    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof WeatherSignals.Props = keyof WeatherSignals.Props> = $Osdk.Instance<WeatherSignals, OPTIONS, K>;
    /** @deprecated use OsdkInstance */
    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof WeatherSignals.Props = keyof WeatherSignals.Props> = OsdkInstance<OPTIONS, K>;
}
export interface WeatherSignals extends $ObjectTypeDefinition {
    osdkMetadata: typeof $osdkMetadata;
    type: 'object';
    apiName: 'WeatherSignals';
    __DefinitionMetadata?: {
        objectSet: WeatherSignals.ObjectSet;
        props: WeatherSignals.Props;
        linksType: WeatherSignals.Links;
        strictProps: WeatherSignals.StrictProps;
        apiName: 'WeatherSignals';
        description: '';
        displayName: 'Weather Signals';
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
        pluralDisplayName: 'Weather Signals';
        primaryKeyApiName: 'weatherSignalId';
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
             *   display name: 'Country'
             */
            country: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Forecast Window'
             */
            forecastWindow: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Hazard Type'
             */
            hazardType: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Precipitation Mm'
             */
            precipitationMm: $PropertyDef<'double', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Region'
             */
            region: $PropertyDef<'string', 'nullable', 'single'>;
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
             *   display name: 'Signal Date'
             */
            signalDate: $PropertyDef<'datetime', 'nullable', 'single'>;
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
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Temperature Max C'
             */
            temperatureMaxC: $PropertyDef<'double', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Weather Signal Id'
             */
            weatherSignalId: $PropertyDef<'string', 'non-nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Wind Max Kph'
             */
            windMaxKph: $PropertyDef<'double', 'nullable', 'single'>;
        };
        rid: 'ri.ontology.main.object-type.3d61abac-b952-41b1-bb0b-3ac8041496e7';
        status: 'EXPERIMENTAL';
        titleProperty: 'hazardType';
        type: 'object';
        visibility: 'NORMAL';
    };
}
export declare const WeatherSignals: WeatherSignals;
