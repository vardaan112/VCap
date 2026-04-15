import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Assets } from './Assets.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from '@osdk/client';
export declare namespace ClimateRiskUsCounty {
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
export declare const ClimateRiskUsCounty: ClimateRiskUsCounty;
