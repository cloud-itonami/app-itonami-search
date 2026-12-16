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
    backendJsBrowser: {
      displayName: 'BackendJsBrowser';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    backendWasm32: {
      displayName: 'BackendWasm32';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compiledTimestamp: {
      displayName: 'CompiledTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    kernelVersion: {
      displayName: 'KernelVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    queryCostModel: {
      displayName: 'QueryCostModel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Run the compiled kernel artifact on both js-browser and wasm32 backends to verify correctness by execution, not compilation.
   */
  export interface Params {
    readonly backendJsBrowser: ActionParam.PrimitiveType<'boolean'>;

    readonly backendWasm32: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compiledTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kernelVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly queryCostModel?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the compiled kernel artifact on both js-browser and wasm32 backends to verify correctness by execution, not compilation.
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
 * Run the compiled kernel artifact on both js-browser and wasm32 backends to verify correctness by execution, not compilation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} backendJsBrowser
 * @param {ActionParam.PrimitiveType<"boolean">} backendWasm32
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} kernelVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [queryCostModel]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyBoundedKernel extends ActionDefinition<verifyBoundedKernel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBoundedKernel';
    description: 'Run the compiled kernel artifact on both js-browser and wasm32 backends to verify correctness by execution, not compilation.';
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
