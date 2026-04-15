import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Assets } from './Assets.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType } from '@osdk/client';
export declare namespace Portfolio {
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
export declare const Portfolio: Portfolio;
