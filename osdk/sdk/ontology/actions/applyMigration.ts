import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedTimestamp: {
      displayName: 'AppliedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    isApplied: {
      displayName: 'IsApplied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    migrationType: {
      displayName: 'MigrationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationVersion: {
      displayName: 'MigrationVersion';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rollbackAvailable: {
      displayName: 'RollbackAvailable';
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
  };

  /**
   * Apply a versioned EDN migration artifact to the target bounded index or search machinery environment.
   */
  export interface Params {
    readonly appliedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApplied: ActionParam.PrimitiveType<'boolean'>;

    readonly migrationType: ActionParam.PrimitiveType<'string'>;

    readonly migrationVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rollbackAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a versioned EDN migration artifact to the target bounded index or search machinery environment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a versioned EDN migration artifact to the target bounded index or search machinery environment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appliedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApplied
 * @param {ActionParam.PrimitiveType<"string">} migrationType
 * @param {ActionParam.PrimitiveType<"string">} migrationVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [rollbackAvailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyMigration extends ActionDefinition<applyMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyMigration';
    description: 'Apply a versioned EDN migration artifact to the target bounded index or search machinery environment.';
    displayName: 'Apply Migration';
    modifiedEntities: {
      MigrationArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: applyMigration.ParamsDefinition;
    rid: 'ri.action.apply-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-migration';

    signatures: applyMigration.Signatures;
  };
  apiName: 'applyMigration';
  type: 'action';
  unsanitizedApiName: 'apply-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyMigration: applyMigration = {
  apiName: 'applyMigration',
  type: 'action',
  unsanitizedApiName: 'apply-migration',
  osdkMetadata: $osdkMetadata,
};
