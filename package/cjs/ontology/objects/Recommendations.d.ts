import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Alerts } from './Alerts.js';
import type { ObjectTypeDefinition as $ObjectTypeDefinition, ObjectMetadata as $ObjectMetadata } from '@osdk/client';
import type { ObjectSet as $ObjectSet, Osdk as $Osdk, PropertyValueWireToClient as $PropType, SingleLinkAccessor as $SingleLinkAccessor } from '@osdk/client';
export declare namespace Recommendations {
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
export declare const Recommendations: Recommendations;
