import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBusinessEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualBudget: {
      displayName: 'AnnualBudget';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    auditId: {
      displayName: 'AuditId';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    entityName: {
      displayName: 'EntityName';
      multiplicity: false;
      nullable: false;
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
    industryCode: {
      displayName: 'IndustryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    websiteUrl: {
      displayName: 'WebsiteUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new business entity with industry classification and optional budget.
   */
  export interface Params {
    readonly annualBudget?: ActionParam.PrimitiveType<'double'> | null;

    readonly auditId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly industryCode: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly websiteUrl: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new business entity with industry classification and optional budget.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBusinessEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBusinessEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new business entity with industry classification and optional budget.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualBudget]
 * @param {ActionParam.PrimitiveType<"string">} [auditId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} industryCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} websiteUrl
 */
export interface registerBusinessEntity extends ActionDefinition<registerBusinessEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBusinessEntity';
    description: 'Registers a new business entity with industry classification and optional budget.';
    displayName: 'Register Business Entity';
    modifiedEntities: {
      BusinessEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBusinessEntity.ParamsDefinition;
    rid: 'ri.action.register-business-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-business-entity';

    signatures: registerBusinessEntity.Signatures;
  };
  apiName: 'registerBusinessEntity';
  type: 'action';
  unsanitizedApiName: 'register-business-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBusinessEntity: registerBusinessEntity = {
  apiName: 'registerBusinessEntity',
  type: 'action',
  unsanitizedApiName: 'register-business-entity',
  osdkMetadata: $osdkMetadata,
};
