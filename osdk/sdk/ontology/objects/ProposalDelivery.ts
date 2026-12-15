import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketingProposal } from './MarketingProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProposalDelivery {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveredAt'
    | 'deliveryChannel'
    | 'deliveryId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSuccessful'
    | 'proposalId'
    | 'recipientAddress'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposal: $SingleLinkAccessor<MarketingProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveredAt'
     */
    readonly deliveredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryChannel'
     */
    readonly deliveryChannel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryId'
     */
    readonly deliveryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSuccessful'
     */
    readonly isSuccessful: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientAddress'
     */
    readonly recipientAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProposalDelivery, ProposalDelivery.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProposalDelivery.Props = keyof ProposalDelivery.Props,
  > = $Osdk.Instance<ProposalDelivery, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProposalDelivery.Props = keyof ProposalDelivery.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProposalDelivery extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProposalDelivery';
  primaryKeyApiName: 'deliveryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProposalDelivery.ObjectSet;
    props: ProposalDelivery.Props;
    linksType: ProposalDelivery.Links;
    strictProps: ProposalDelivery.StrictProps;
    requiredProps: 'deliveryId';
    apiName: 'ProposalDelivery';
    description: 'A record of a proposal being delivered via XRPC or email.';
    displayName: 'Proposal Delivery';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      proposal: $ObjectMetadata.Link<MarketingProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deliveryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveredAt'
       */
      deliveredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryChannel'
       */
      deliveryChannel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryId'
       */
      deliveryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSuccessful'
       */
      isSuccessful: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientAddress'
       */
      recipientAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProposalDelivery';
    status: 'ACTIVE';
    titleProperty: 'deliveryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProposalDelivery = {
  type: 'object',
  apiName: 'ProposalDelivery',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deliveryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProposalDelivery',
  },
} satisfies ProposalDelivery & { internalDoNotUseMetadata: { rid: string } } as ProposalDelivery;
