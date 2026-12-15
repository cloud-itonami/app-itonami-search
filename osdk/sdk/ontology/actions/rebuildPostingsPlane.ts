import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildPostingsPlane {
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
    queryCost: {
      displayName: 'QueryCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rebuiltAt: {
      displayName: 'RebuiltAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    termCount: {
      displayName: 'TermCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Rebuild the postings serving plane from documents or datoms.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly queryCost: ActionParam.PrimitiveType<'double'>;

    readonly rebuiltAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly termCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rebuild the postings serving plane from documents or datoms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildPostingsPlane.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildPostingsPlane.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rebuild the postings serving plane from documents or datoms.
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
 * @param {ActionParam.PrimitiveType<"double">} queryCost
 * @param {ActionParam.PrimitiveType<"timestamp">} rebuiltAt
 * @param {ActionParam.PrimitiveType<"integer">} termCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildPostingsPlane extends ActionDefinition<rebuildPostingsPlane.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildPostingsPlane';
    description: 'Rebuild the postings serving plane from documents or datoms.';
    displayName: 'Rebuild Postings Plane';
    modifiedEntities: {
      PostingsPlane: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildPostingsPlane.ParamsDefinition;
    rid: 'ri.action.rebuild-postings-plane';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-postings-plane';

    signatures: rebuildPostingsPlane.Signatures;
  };
  apiName: 'rebuildPostingsPlane';
  type: 'action';
  unsanitizedApiName: 'rebuild-postings-plane';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildPostingsPlane: rebuildPostingsPlane = {
  apiName: 'rebuildPostingsPlane',
  type: 'action',
  unsanitizedApiName: 'rebuild-postings-plane',
  osdkMetadata: $osdkMetadata,
};
