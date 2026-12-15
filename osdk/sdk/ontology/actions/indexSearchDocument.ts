import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace indexSearchDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    body: {
      displayName: 'Body';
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
    indexedAt: {
      displayName: 'IndexedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Add or update a document in the in-memory corpus for scoring.
   */
  export interface Params {
    readonly body: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or update a document in the in-memory corpus for scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: indexSearchDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<indexSearchDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or update a document in the in-memory corpus for scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} body
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} indexedAt
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface indexSearchDocument extends ActionDefinition<indexSearchDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'indexSearchDocument';
    description: 'Add or update a document in the in-memory corpus for scoring.';
    displayName: 'Index Search Document';
    modifiedEntities: {
      SearchDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: indexSearchDocument.ParamsDefinition;
    rid: 'ri.action.index-search-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'index-search-document';

    signatures: indexSearchDocument.Signatures;
  };
  apiName: 'indexSearchDocument';
  type: 'action';
  unsanitizedApiName: 'index-search-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const indexSearchDocument: indexSearchDocument = {
  apiName: 'indexSearchDocument',
  type: 'action',
  unsanitizedApiName: 'index-search-document',
  osdkMetadata: $osdkMetadata,
};
