import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyBoundedKernel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backend: {
      displayName: 'Backend';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Run the compiled kernel artifact on the target backend to verify correctness.
   */
  export interface Params {
    readonly backend: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the compiled kernel artifact on the target backend to verify correctness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyBoundedKernel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyBoundedKernel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the compiled kernel artifact on the target backend to verify correctness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backend
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyBoundedKernel extends ActionDefinition<verifyBoundedKernel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBoundedKernel';
    description: 'Run the compiled kernel artifact on the target backend to verify correctness.';
    displayName: 'Verify Bounded Kernel';
    modifiedEntities: {
      BoundedSearchKernel: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyBoundedKernel.ParamsDefinition;
    rid: 'ri.action.verify-bounded-kernel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-bounded-kernel';

    signatures: verifyBoundedKernel.Signatures;
  };
  apiName: 'verifyBoundedKernel';
  type: 'action';
  unsanitizedApiName: 'verify-bounded-kernel';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyBoundedKernel: verifyBoundedKernel = {
  apiName: 'verifyBoundedKernel',
  type: 'action',
  unsanitizedApiName: 'verify-bounded-kernel',
  osdkMetadata: $osdkMetadata,
};
