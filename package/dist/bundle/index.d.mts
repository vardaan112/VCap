/** /@varnicap/sdk/index **/
declare module "@varnicap/sdk" {
	export {} from '@varnicap/sdk/ontology/actions';
	export * as $Actions from '@varnicap/sdk/ontology/actions';
	export {} from '@varnicap/sdk/ontology/interfaces';
	export * as $Interfaces from '@varnicap/sdk/ontology/interfaces';
	export { Alerts, Assets, ClimateRiskUsCounty, GeopoliticalEventSignals, Portfolio, Recommendations, WeatherSignals, } from '@varnicap/sdk/ontology/objects';
	export * as $Objects from '@varnicap/sdk/ontology/objects';
	export { assetRiskSumary } from '@varnicap/sdk/ontology/queries';
	export * as $Queries from '@varnicap/sdk/ontology/queries';
	export { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	export { $ontologyRid } from '@varnicap/sdk/OntologyMetadata';
}
/** /@varnicap/sdk/OntologyMetadata **/
declare module "@varnicap/sdk/OntologyMetadata" {
	export type $ExpectedClientVersion = '2.7.0';
	export const $osdkMetadata: {
	    extraUserAgent: string;
	};
	export const $ontologyRid = "ri.ontology.main.ontology.06a90eb6-02f9-4b80-b69b-bf573fc8e011";
}
/** /@varnicap/sdk/ontology/actions **/
declare module "@varnicap/sdk/ontology/actions" {
	export {};
}
/** /@varnicap/sdk/ontology/interfaces **/
declare module "@varnicap/sdk/ontology/interfaces" {
	export {};
}
/** /@varnicap/sdk/ontology/objects **/
declare module "@varnicap/sdk/ontology/objects" {
	export { Alerts } from '@varnicap/sdk/ontology/objects/Alerts';
	export { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	export { ClimateRiskUsCounty } from '@varnicap/sdk/ontology/objects/ClimateRiskUsCounty';
	export { GeopoliticalEventSignals } from '@varnicap/sdk/ontology/objects/GeopoliticalEventSignals';
	export { Portfolio } from '@varnicap/sdk/ontology/objects/Portfolio';
	export { Recommendations } from '@varnicap/sdk/ontology/objects/Recommendations';
	export { WeatherSignals } from '@varnicap/sdk/ontology/objects/WeatherSignals';
}
/** /@varnicap/sdk/ontology/queries **/
declare module "@varnicap/sdk/ontology/queries" {
	export { assetRiskSumary } from '@varnicap/sdk/ontology/queries/assetRiskSumary';
}
/** /@varnicap/sdk/ontology/objects/Alerts **/
declare module "@varnicap/sdk/ontology/objects/Alerts" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	import type { Recommendations } from '@varnicap/sdk/ontology/objects/Recommendations';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from 'internal/@osdk/client';
	export namespace Alerts {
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
	export const Alerts: Alerts;
}
/** /@varnicap/sdk/ontology/objects/Assets **/
declare module "@varnicap/sdk/ontology/objects/Assets" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { WeatherSignals } from '@varnicap/sdk/ontology/objects/WeatherSignals';
	import type { Alerts } from '@varnicap/sdk/ontology/objects/Alerts';
	import type { ClimateRiskUsCounty } from '@varnicap/sdk/ontology/objects/ClimateRiskUsCounty';
	import type { Portfolio } from '@varnicap/sdk/ontology/objects/Portfolio';
	import type { GeopoliticalEventSignals } from '@varnicap/sdk/ontology/objects/GeopoliticalEventSignals';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from 'internal/@osdk/client';
	export namespace Assets {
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
	export const Assets: Assets;
}
/** /@varnicap/sdk/ontology/objects/ClimateRiskUsCounty **/
declare module "@varnicap/sdk/ontology/objects/ClimateRiskUsCounty" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from 'internal/@osdk/client';
	export namespace ClimateRiskUsCounty {
	    type PropertyKeys = 'riskIndexScore' | 'country' | 'communityResilience' | 'sourceVersion' | 'county' | 'climateRiskId' | 'expectedAnnualLossRate' | 'hazardType' | 'sourceUrl' | 'sourceProvider' | 'socialVulnerability' | 'assetId' | 'state';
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
	         *   display name: 'Climate Risk Id'
	         */
	        readonly climateRiskId: $PropType['string'];
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Community Resilience'
	         */
	        readonly communityResilience: $PropType['string'] | undefined;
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
	         *   display name: 'County'
	         */
	        readonly county: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Expected Annual Loss Rate'
	         */
	        readonly expectedAnnualLossRate: $PropType['double'] | undefined;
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
	         *   display name: 'Risk Index Score'
	         */
	        readonly riskIndexScore: $PropType['integer'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Social Vulnerability'
	         */
	        readonly socialVulnerability: $PropType['string'] | undefined;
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
	         *   display name: 'Source Version'
	         */
	        readonly sourceVersion: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'State'
	         */
	        readonly state: $PropType['string'] | undefined;
	    }
	    type StrictProps = Props;
	    interface ObjectSet extends $ObjectSet<ClimateRiskUsCounty, ClimateRiskUsCounty.ObjectSet> {
	    }
	    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof ClimateRiskUsCounty.Props = keyof ClimateRiskUsCounty.Props> = $Osdk.Instance<ClimateRiskUsCounty, OPTIONS, K>;
	    /** @deprecated use OsdkInstance */
	    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof ClimateRiskUsCounty.Props = keyof ClimateRiskUsCounty.Props> = OsdkInstance<OPTIONS, K>;
	}
	export interface ClimateRiskUsCounty extends $ObjectTypeDefinition {
	    osdkMetadata: typeof $osdkMetadata;
	    type: 'object';
	    apiName: 'ClimateRiskUsCounty';
	    __DefinitionMetadata?: {
	        objectSet: ClimateRiskUsCounty.ObjectSet;
	        props: ClimateRiskUsCounty.Props;
	        linksType: ClimateRiskUsCounty.Links;
	        strictProps: ClimateRiskUsCounty.StrictProps;
	        apiName: 'ClimateRiskUsCounty';
	        description: '';
	        displayName: 'Climate Risk Us County';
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
	        pluralDisplayName: 'Climate Risk Us Counties';
	        primaryKeyApiName: 'climateRiskId';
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
	             *   display name: 'Climate Risk Id'
	             */
	            climateRiskId: $PropertyDef<'string', 'non-nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Community Resilience'
	             */
	            communityResilience: $PropertyDef<'string', 'nullable', 'single'>;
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
	             *   display name: 'County'
	             */
	            county: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Expected Annual Loss Rate'
	             */
	            expectedAnnualLossRate: $PropertyDef<'double', 'nullable', 'single'>;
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
	             *   display name: 'Risk Index Score'
	             */
	            riskIndexScore: $PropertyDef<'integer', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Social Vulnerability'
	             */
	            socialVulnerability: $PropertyDef<'string', 'nullable', 'single'>;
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
	             *   display name: 'Source Version'
	             */
	            sourceVersion: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'State'
	             */
	            state: $PropertyDef<'string', 'nullable', 'single'>;
	        };
	        rid: 'ri.ontology.main.object-type.33e9ae42-1ff7-4edf-b040-200f3dc91d58';
	        status: 'EXPERIMENTAL';
	        titleProperty: 'country';
	        type: 'object';
	        visibility: 'NORMAL';
	    };
	}
	export const ClimateRiskUsCounty: ClimateRiskUsCounty;
}
/** /@varnicap/sdk/ontology/objects/GeopoliticalEventSignals **/
declare module "@varnicap/sdk/ontology/objects/GeopoliticalEventSignals" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from 'internal/@osdk/client';
	export namespace GeopoliticalEventSignals {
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
	export const GeopoliticalEventSignals: GeopoliticalEventSignals;
}
/** /@varnicap/sdk/ontology/objects/Portfolio **/
declare module "@varnicap/sdk/ontology/objects/Portfolio" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType } from 'internal/@osdk/client';
	export namespace Portfolio {
	    type PropertyKeys = 'owner' | 'lastUpdated' | 'portfolioId' | 'familyName' | 'name' | 'aum' | 'baseCurrency';
	    interface Links {
	        readonly assets: Assets.ObjectSet;
	    }
	    interface Props {
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Aum'
	         */
	        readonly aum: $PropType['integer'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Base Currency'
	         */
	        readonly baseCurrency: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Family Name'
	         */
	        readonly familyName: $PropType['string'] | undefined;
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
	         *   display name: 'Name'
	         */
	        readonly name: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Owner'
	         */
	        readonly owner: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Portfolio Id'
	         */
	        readonly portfolioId: $PropType['string'];
	    }
	    type StrictProps = Props;
	    interface ObjectSet extends $ObjectSet<Portfolio, Portfolio.ObjectSet> {
	    }
	    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof Portfolio.Props = keyof Portfolio.Props> = $Osdk.Instance<Portfolio, OPTIONS, K>;
	    /** @deprecated use OsdkInstance */
	    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof Portfolio.Props = keyof Portfolio.Props> = OsdkInstance<OPTIONS, K>;
	}
	export interface Portfolio extends $ObjectTypeDefinition {
	    osdkMetadata: typeof $osdkMetadata;
	    type: 'object';
	    apiName: 'Portfolio';
	    __DefinitionMetadata?: {
	        objectSet: Portfolio.ObjectSet;
	        props: Portfolio.Props;
	        linksType: Portfolio.Links;
	        strictProps: Portfolio.StrictProps;
	        apiName: 'Portfolio';
	        description: '';
	        displayName: 'Portfolio';
	        icon: {
	            type: 'blueprint';
	            color: '#4C90F0';
	            name: 'cube';
	        };
	        implements: [];
	        interfaceMap: {};
	        inverseInterfaceMap: {};
	        links: {
	            assets: $ObjectMetadata.Link<Assets, true>;
	        };
	        pluralDisplayName: 'Portfolios';
	        primaryKeyApiName: 'portfolioId';
	        primaryKeyType: 'string';
	        properties: {
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Aum'
	             */
	            aum: $PropertyDef<'integer', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Base Currency'
	             */
	            baseCurrency: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Family Name'
	             */
	            familyName: $PropertyDef<'string', 'nullable', 'single'>;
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
	             *   display name: 'Name'
	             */
	            name: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Owner'
	             */
	            owner: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Portfolio Id'
	             */
	            portfolioId: $PropertyDef<'string', 'non-nullable', 'single'>;
	        };
	        rid: 'ri.ontology.main.object-type.f0ca3adc-298d-4c35-be9f-d2cd6074a1ec';
	        status: 'EXPERIMENTAL';
	        titleProperty: 'name';
	        type: 'object';
	        visibility: 'NORMAL';
	    };
	}
	export const Portfolio: Portfolio;
}
/** /@varnicap/sdk/ontology/objects/Recommendations **/
declare module "@varnicap/sdk/ontology/objects/Recommendations" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Alerts } from '@varnicap/sdk/ontology/objects/Alerts';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from 'internal/@osdk/client';
	export namespace Recommendations {
	    type PropertyKeys = 'owner' | 'createdAt' | 'actionText' | 'assetId' | 'alertId' | 'recommendationId' | 'title' | 'priority' | 'status';
	    interface Links {
	        readonly alert: $SingleLinkAccessor<Alerts>;
	    }
	    interface Props {
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Action Text'
	         */
	        readonly actionText: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Alert Id'
	         */
	        readonly alertId: $PropType['string'] | undefined;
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
	         *   display name: 'Created At'
	         */
	        readonly createdAt: $PropType['datetime'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Owner'
	         */
	        readonly owner: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Priority'
	         */
	        readonly priority: $PropType['string'] | undefined;
	        /**
	         * @experimental
	         *
	         *   property status: experimental
	         *
	         *   display name: 'Recommendation Id'
	         */
	        readonly recommendationId: $PropType['string'];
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
	         *   display name: 'Title'
	         */
	        readonly title: $PropType['string'] | undefined;
	    }
	    type StrictProps = Props;
	    interface ObjectSet extends $ObjectSet<Recommendations, Recommendations.ObjectSet> {
	    }
	    type OsdkInstance<OPTIONS extends never | '$rid' = never, K extends keyof Recommendations.Props = keyof Recommendations.Props> = $Osdk.Instance<Recommendations, OPTIONS, K>;
	    /** @deprecated use OsdkInstance */
	    type OsdkObject<OPTIONS extends never | '$rid' = never, K extends keyof Recommendations.Props = keyof Recommendations.Props> = OsdkInstance<OPTIONS, K>;
	}
	export interface Recommendations extends $ObjectTypeDefinition {
	    osdkMetadata: typeof $osdkMetadata;
	    type: 'object';
	    apiName: 'Recommendations';
	    __DefinitionMetadata?: {
	        objectSet: Recommendations.ObjectSet;
	        props: Recommendations.Props;
	        linksType: Recommendations.Links;
	        strictProps: Recommendations.StrictProps;
	        apiName: 'Recommendations';
	        description: '';
	        displayName: 'Recommendations';
	        icon: {
	            type: 'blueprint';
	            color: '#4C90F0';
	            name: 'cube';
	        };
	        implements: [];
	        interfaceMap: {};
	        inverseInterfaceMap: {};
	        links: {
	            alert: $ObjectMetadata.Link<Alerts, false>;
	        };
	        pluralDisplayName: 'Recommendations';
	        primaryKeyApiName: 'recommendationId';
	        primaryKeyType: 'string';
	        properties: {
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Action Text'
	             */
	            actionText: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Alert Id'
	             */
	            alertId: $PropertyDef<'string', 'nullable', 'single'>;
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
	             *   display name: 'Created At'
	             */
	            createdAt: $PropertyDef<'datetime', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Owner'
	             */
	            owner: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Priority'
	             */
	            priority: $PropertyDef<'string', 'nullable', 'single'>;
	            /**
	             * @experimental
	             *
	             *   property status: experimental
	             *
	             *   display name: 'Recommendation Id'
	             */
	            recommendationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
	             *   display name: 'Title'
	             */
	            title: $PropertyDef<'string', 'nullable', 'single'>;
	        };
	        rid: 'ri.ontology.main.object-type.4903266d-679f-45c6-9d61-3ae33b789b86';
	        status: 'EXPERIMENTAL';
	        titleProperty: 'title';
	        type: 'object';
	        visibility: 'NORMAL';
	    };
	}
	export const Recommendations: Recommendations;
}
/** /@varnicap/sdk/ontology/objects/WeatherSignals **/
declare module "@varnicap/sdk/ontology/objects/WeatherSignals" {
	import type { PropertyDef as $PropertyDef } from 'internal/@osdk/client';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from 'internal/@osdk/client';
	import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from 'internal/@osdk/client';
	export namespace WeatherSignals {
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
	export const WeatherSignals: WeatherSignals;
}
/** /@varnicap/sdk/ontology/queries/assetRiskSumary **/
declare module "@varnicap/sdk/ontology/queries/assetRiskSumary" {
	import type { QueryDefinition, QueryParam, QueryResult, VersionBound } from 'internal/@osdk/client';
	import type { $ExpectedClientVersion } from '@varnicap/sdk/OntologyMetadata';
	import { $osdkMetadata } from '@varnicap/sdk/OntologyMetadata';
	import type { Assets } from '@varnicap/sdk/ontology/objects/Assets';
	export namespace assetRiskSumary {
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
	export const assetRiskSumary: assetRiskSumary;
}