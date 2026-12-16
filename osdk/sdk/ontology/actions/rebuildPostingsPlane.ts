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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    documentCount: {
      displayName: 'DocumentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    intersectionEnabled: {
      displayName: 'IntersectionEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isRebuildable: {
      displayName: 'IsRebuildable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRebuildTimestamp: {
      displayName: 'LastRebuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
   * Rebuild the entire postings plane from source documents or datoms, resetting term-to-sorted-doc-id mappings.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intersectionEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isRebuildable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRebuildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly termCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rebuild the entire postings plane from source documents or datoms, resetting term-to-sorted-doc-id mappings.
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
 * Rebuild the entire postings plane from source documents or datoms, resetting term-to-sorted-doc-id mappings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} documentCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [intersectionEnabled]
 * @param {ActionParam.PrimitiveType<"boolean">} isRebuildable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRebuildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} termCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildPostingsPlane extends ActionDefinition<rebuildPostingsPlane.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildPostingsPlane';
    description: 'Rebuild the entire postings plane from source documents or datoms, resetting term-to-sorted-doc-id mappings.';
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
