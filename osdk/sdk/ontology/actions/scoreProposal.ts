import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creativityScore: {
      displayName: 'CreativityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overallScore: {
      displayName: 'OverallScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relevanceScore: {
      displayName: 'RelevanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scoredAt: {
      displayName: 'ScoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scoreId: {
      displayName: 'ScoreId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates and scores a marketing proposal for quality, relevance, and creativity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creativityScore: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overallScore: ActionParam.PrimitiveType<'double'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly relevanceScore: ActionParam.PrimitiveType<'double'>;

    readonly scoredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scoreId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates and scores a marketing proposal for quality, relevance, and creativity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates and scores a marketing proposal for quality, relevance, and creativity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} creativityScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} overallScore
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"double">} relevanceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [scoredAt]
 * @param {ActionParam.PrimitiveType<"string">} scoreId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreProposal extends ActionDefinition<scoreProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreProposal';
    description: 'Evaluates and scores a marketing proposal for quality, relevance, and creativity.';
    displayName: 'Score Proposal';
    modifiedEntities: {
      ProposalScore: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreProposal.ParamsDefinition;
    rid: 'ri.action.score-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-proposal';

    signatures: scoreProposal.Signatures;
  };
  apiName: 'scoreProposal';
  type: 'action';
  unsanitizedApiName: 'score-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreProposal: scoreProposal = {
  apiName: 'scoreProposal',
  type: 'action',
  unsanitizedApiName: 'score-proposal',
  osdkMetadata: $osdkMetadata,
};
