import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { WeatherSignals } from './WeatherSignals.js';
import type { Alerts } from './Alerts.js';
import type { ClimateRiskUsCounty } from './ClimateRiskUsCounty.js';
import type { Portfolio } from './Portfolio.js';
import type { GeopoliticalEventSignals } from './GeopoliticalEventSignals.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from '@osdk/client';
export declare namespace Assets {
    type PropertyKeys = 'country' | 'latitude' | 'liquidityBucket' | 'exposureScore' | 'assetType' | 'lastUpdated' | 'stateOrRegion' | 'portfolioId' | 'assetId' | 'geography' | 'name' | 'currency' | 'sector' | 'currentValue' | 'longitude';
    interface Links {
        readonly alerts: Alerts.ObjectSet;
        readonly climateRiskUsCounties: ClimateRiskUsCounty.ObjectSet;
        readonly geopoliticalEventSignals: GeopoliticalEventSignals.ObjectSet;
        readonly portfolio: $SingleLinkAccessor<Portfolio>;
        readonly weatherSignals: WeatherSignals.ObjectSet;
    }
    interface Props {
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Asset Id'
         */
        readonly assetId: $PropType['string'];
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Asset Type'
         */
        readonly assetType: $PropType['string'] | undefined;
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
         *   display name: 'Currency'
         */
        readonly currency: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Current Value'
         */
        readonly currentValue: $PropType['integer'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Exposure Score'
         */
        readonly exposureScore: $PropType['integer'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Geography'
         */
        readonly geography: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Last Updated'
         */
        readonly lastUpdated: $PropType['datetime'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Latitude'
         */
        readonly latitude: $PropType['double'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Liquidity Bucket'
         */
        readonly liquidityBucket: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Longitude'
         */
        readonly longitude: $PropType['double'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'Name'
         */
        readonly name: $PropType['string'] | undefined;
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
         *   display name: 'Sector'
         */
        readonly sector: $PropType['string'] | undefined;
        /**
         * @experimental
         *
         *   property status: experimental
         *
         *   display name: 'State Or Region'
         */
        readonly stateOrRegion: $PropType['string'] | undefined;
    }
    type StrictProps = Props;
    interface ObjectSet extends $ObjectSet<Assets, Assets.ObjectSet> {
    }
    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof Assets.Props = keyof Assets.Props> = $Osdk.Instance<Assets, OPTIONS, K>;
    /** @deprecated use OsdkInstance */
    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof Assets.Props = keyof Assets.Props> = OsdkInstance<OPTIONS, K>;
}
export interface Assets extends $ObjectTypeDefinition {
    osdkMetadata: typeof $osdkMetadata;
    type: 'object';
    apiName: 'Assets';
    __DefinitionMetadata?: {
        objectSet: Assets.ObjectSet;
        props: Assets.Props;
        linksType: Assets.Links;
        strictProps: Assets.StrictProps;
        apiName: 'Assets';
        description: '';
        displayName: 'Assets';
        icon: {
            type: 'blueprint';
            color: '#4C90F0';
            name: 'cube';
        };
        implements: [];
        interfaceMap: {};
        inverseInterfaceMap: {};
        links: {
            alerts: $ObjectMetadata.Link<Alerts, true>;
            climateRiskUsCounties: $ObjectMetadata.Link<ClimateRiskUsCounty, true>;
            geopoliticalEventSignals: $ObjectMetadata.Link<GeopoliticalEventSignals, true>;
            portfolio: $ObjectMetadata.Link<Portfolio, false>;
            weatherSignals: $ObjectMetadata.Link<WeatherSignals, true>;
        };
        pluralDisplayName: 'Assets';
        primaryKeyApiName: 'assetId';
        primaryKeyType: 'string';
        properties: {
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Asset Id'
             */
            assetId: $PropertyDef<'string', 'non-nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Asset Type'
             */
            assetType: $PropertyDef<'string', 'nullable', 'single'>;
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
             *   display name: 'Currency'
             */
            currency: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Current Value'
             */
            currentValue: $PropertyDef<'integer', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Exposure Score'
             */
            exposureScore: $PropertyDef<'integer', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Geography'
             */
            geography: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Last Updated'
             */
            lastUpdated: $PropertyDef<'datetime', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Latitude'
             */
            latitude: $PropertyDef<'double', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Liquidity Bucket'
             */
            liquidityBucket: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Longitude'
             */
            longitude: $PropertyDef<'double', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'Name'
             */
            name: $PropertyDef<'string', 'nullable', 'single'>;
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
             *   display name: 'Sector'
             */
            sector: $PropertyDef<'string', 'nullable', 'single'>;
            /**
             * @experimental
             *
             *   property status: experimental
             *
             *   display name: 'State Or Region'
             */
            stateOrRegion: $PropertyDef<'string', 'nullable', 'single'>;
        };
        rid: 'ri.ontology.main.object-type.8e510f24-c801-40ea-b6bd-137cc7cfcc75';
        status: 'EXPERIMENTAL';
        titleProperty: 'name';
        type: 'object';
        visibility: 'NORMAL';
    };
}
export declare const Assets: Assets;
