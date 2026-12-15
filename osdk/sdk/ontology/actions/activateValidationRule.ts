import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateValidationRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCheckedAt: {
      displayName: 'LastCheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ruleSource: {
      displayName: 'RuleSource';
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
   * Enable enforcement of a validation rule against search documents.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCheckedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ruleSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable enforcement of a validation rule against search documents.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateValidationRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateValidationRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable enforcement of a validation rule against search documents.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCheckedAt
 * @param {ActionParam.PrimitiveType<"string">} ruleSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateValidationRule extends ActionDefinition<activateValidationRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateValidationRule';
    description: 'Enable enforcement of a validation rule against search documents.';
    displayName: 'Activate Validation Rule';
    modifiedEntities: {
      ValidationRule: {
        created: true;
        modified: false;
      };
    };
    parameters: activateValidationRule.ParamsDefinition;
    rid: 'ri.action.activate-validation-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-validation-rule';

    signatures: activateValidationRule.Signatures;
  };
  apiName: 'activateValidationRule';
  type: 'action';
  unsanitizedApiName: 'activate-validation-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateValidationRule: activateValidationRule = {
  apiName: 'activateValidationRule',
  type: 'action',
  unsanitizedApiName: 'activate-validation-rule',
  osdkMetadata: $osdkMetadata,
};
