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

export namespace ProposalScore {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'compositeScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'feasibilityScore'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'proposalId'
    | 'relevanceScore'
    | 'repositoryAnchorId'
    | 'scoreId'
    | 'scoreTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposal: $SingleLinkAccessor<MarketingProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompositeScore'
     */
    readonly compositeScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FeasibilityScore'
     */
    readonly feasibilityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelevanceScore'
     */
    readonly relevanceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScoreId'
     */
    readonly scoreId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScoreTimestamp'
     */
    readonly scoreTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProposalScore, ProposalScore.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProposalScore.Props = keyof ProposalScore.Props,
  > = $Osdk.Instance<ProposalScore, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProposalScore.Props = keyof ProposalScore.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProposalScore extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProposalScore';
  primaryKeyApiName: 'scoreId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProposalScore.ObjectSet;
    props: ProposalScore.Props;
    linksType: ProposalScore.Links;
    strictProps: ProposalScore.StrictProps;
    requiredProps: 'scoreId';
    apiName: 'ProposalScore';
    description: 'A scored evaluation of a marketing proposal draft.';
    displayName: 'Proposal Score';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      proposal: $ObjectMetadata.Link<MarketingProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scoreId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompositeScore'
       */
      compositeScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FeasibilityScore'
       */
      feasibilityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelevanceScore'
       */
      relevanceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScoreId'
       */
      scoreId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScoreTimestamp'
       */
      scoreTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProposalScore';
    status: 'ACTIVE';
    titleProperty: 'scoreId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProposalScore = {
  type: 'object',
  apiName: 'ProposalScore',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scoreId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProposalScore',
  },
} satisfies ProposalScore & { internalDoNotUseMetadata: { rid: string } } as ProposalScore;
