import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetAmount: {
      displayName: 'BudgetAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    copyDraft: {
      displayName: 'CopyDraft';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scoreValue: {
      displayName: 'ScoreValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    strategySummary: {
      displayName: 'StrategySummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Drafts a new web-marketing proposal for a given business entity, generating strategy and copy.
   */
  export interface Params {
    readonly budgetAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly copyDraft: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly scoreValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly strategySummary: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Drafts a new web-marketing proposal for a given business entity, generating strategy and copy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Drafts a new web-marketing proposal for a given business entity, generating strategy and copy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [budgetAmount]
 * @param {ActionParam.PrimitiveType<"string">} copyDraft
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"double">} [scoreValue]
 * @param {ActionParam.PrimitiveType<"string">} strategySummary
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createProposal extends ActionDefinition<createProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createProposal';
    description: 'Drafts a new web-marketing proposal for a given business entity, generating strategy and copy.';
    displayName: 'Create Proposal';
    modifiedEntities: {
      MarketingProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: createProposal.ParamsDefinition;
    rid: 'ri.action.create-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-proposal';

    signatures: createProposal.Signatures;
  };
  apiName: 'createProposal';
  type: 'action';
  unsanitizedApiName: 'create-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const createProposal: createProposal = {
  apiName: 'createProposal',
  type: 'action',
  unsanitizedApiName: 'create-proposal',
  osdkMetadata: $osdkMetadata,
};
