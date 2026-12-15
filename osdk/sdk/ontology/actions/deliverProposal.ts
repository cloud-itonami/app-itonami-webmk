import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deliverProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryChannel: {
      displayName: 'DeliveryChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deliveryId: {
      displayName: 'DeliveryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recipientAddress: {
      displayName: 'RecipientAddress';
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
   * Delivers an existing proposal to the recipient via XRPC or email channel.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryChannel: ActionParam.PrimitiveType<'string'>;

    readonly deliveryId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recipientAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Delivers an existing proposal to the recipient via XRPC or email channel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deliverProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deliverProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Delivers an existing proposal to the recipient via XRPC or email channel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveredAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryChannel
 * @param {ActionParam.PrimitiveType<"string">} deliveryId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} recipientAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deliverProposal extends ActionDefinition<deliverProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deliverProposal';
    description: 'Delivers an existing proposal to the recipient via XRPC or email channel.';
    displayName: 'Deliver Proposal';
    modifiedEntities: {
      ProposalDelivery: {
        created: true;
        modified: false;
      };
    };
    parameters: deliverProposal.ParamsDefinition;
    rid: 'ri.action.deliver-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deliver-proposal';

    signatures: deliverProposal.Signatures;
  };
  apiName: 'deliverProposal';
  type: 'action';
  unsanitizedApiName: 'deliver-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const deliverProposal: deliverProposal = {
  apiName: 'deliverProposal',
  type: 'action',
  unsanitizedApiName: 'deliver-proposal',
  osdkMetadata: $osdkMetadata,
};
