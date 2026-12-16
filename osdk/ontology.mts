import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBoundedIndex = defineObject({
  apiName: "BoundedIndex",
  displayName: "Bounded Index",
  pluralDisplayName: "Bounded Indexs",
  description: "A name-keyed document registry with a closed field-weight table, bounded to 31 entries per the kotoba typed-map constraint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indexName: str(),
    entryCount: int(),
    fieldWeightTable: str(),
    isRebuildable: bool(),
    lastRebuildTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundedSearchKernel = defineObject({
  apiName: "BoundedSearchKernel",
  displayName: "Bounded Search Kernel",
  pluralDisplayName: "Bounded Search Kernels",
  description: "A capability-free kernel compiled by amu and verified by running on both js-browser and wasm32 backends.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kernelVersion: str(),
    backendJsBrowser: bool(),
    backendWasm32: bool(),
    compiledTimestamp: ts(),
    queryCostModel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostingsPlane = defineObject({
  apiName: "PostingsPlane",
  displayName: "Postings Plane",
  pluralDisplayName: "Postings Planes",
  description: "The serving plane mapping terms to sorted document IDs, supporting AND-by-intersection queries rebuildable from documents or datoms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    termCount: int(),
    documentCount: int(),
    isRebuildable: bool(),
    lastRebuildTimestamp: ts(),
    intersectionEnabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSearchDocument = defineObject({
  apiName: "SearchDocument",
  displayName: "Search Document",
  pluralDisplayName: "Search Documents",
  description: "An indexed document record containing title and body fields, scored by the search model over the corpus.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    body: str(),
    score: dbl(),
    indexedTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A governed validation rule binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE execution modes via SHA-256 digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    lastEvaluatedTimestamp: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationArtifact = defineObject({
  apiName: "MigrationArtifact",
  displayName: "Migration Artifact",
  pluralDisplayName: "Migration Artifacts",
  description: "A versioned EDN migration artifact for bounded index and search machinery transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationVersion: str(),
    migrationType: str(),
    isApplied: bool(),
    appliedTimestamp: ts(),
    rollbackAvailable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsSearchDocument = defineLink({
  apiName: "containsSearchDocument",
  one: {
    object: objBoundedIndex,
    metadata: {
      apiName: "searchDocuments",
      displayName: "searchDocuments",
      pluralDisplayName: "searchDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSearchDocument,
    metadata: {
      apiName: "containingIndex",
      displayName: "containingIndex",
      pluralDisplayName: "containingIndex",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndexesViaPostingsPlane = defineLink({
  apiName: "indexesViaPostingsPlane",
  one: {
    object: objPostingsPlane,
    metadata: {
      apiName: "indexedDocuments",
      displayName: "indexedDocuments",
      pluralDisplayName: "indexedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSearchDocument,
    metadata: {
      apiName: "indexingPlane",
      displayName: "indexingPlane",
      pluralDisplayName: "indexingPlane",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesBoundedKernel = defineLink({
  apiName: "validatesBoundedKernel",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "validatedKernels",
      displayName: "validatedKernels",
      pluralDisplayName: "validatedKernels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedSearchKernel,
    metadata: {
      apiName: "validatingRule",
      displayName: "validatingRule",
      pluralDisplayName: "validatingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratesBoundedIndex = defineLink({
  apiName: "migratesBoundedIndex",
  one: {
    object: objMigrationArtifact,
    metadata: {
      apiName: "migratedIndexes",
      displayName: "migratedIndexes",
      pluralDisplayName: "migratedIndexes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "sourceMigration",
      displayName: "sourceMigration",
      pluralDisplayName: "sourceMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServesViaPostingsPlane = defineLink({
  apiName: "servesViaPostingsPlane",
  one: {
    object: objBoundedSearchKernel,
    metadata: {
      apiName: "servingPostingsPlanes",
      displayName: "servingPostingsPlanes",
      pluralDisplayName: "servingPostingsPlanes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostingsPlane,
    metadata: {
      apiName: "servedByKernel",
      displayName: "servedByKernel",
      pluralDisplayName: "servedByKernel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "boundedSearchOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "boundedSearchOntologyGovernedRecords",
      displayName: "boundedSearchOntologyGovernedRecords",
      pluralDisplayName: "boundedSearchOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "boundedSearchOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "boundedSearchOntologyDomainItems",
      displayName: "boundedSearchOntologyDomainItems",
      pluralDisplayName: "boundedSearchOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIndexSearchDocument = defineCreateObjectAction({
  objectType: objSearchDocument,
  apiName: "index-search-document",
  displayName: "Index Search Document",
  description: "Index a new search document into the bounded index and update the postings plane with term-to-doc-id mappings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    body: reqStr(),
    score: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildPostingsPlane = defineCreateObjectAction({
  objectType: objPostingsPlane,
  apiName: "rebuild-postings-plane",
  displayName: "Rebuild Postings Plane",
  description: "Rebuild the entire postings plane from source documents or datoms, resetting term-to-sorted-doc-id mappings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    termCount: reqInt(),
    documentCount: reqInt(),
    isRebuildable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBoundedKernel = defineCreateObjectAction({
  objectType: objBoundedSearchKernel,
  apiName: "verify-bounded-kernel",
  displayName: "Verify Bounded Kernel",
  description: "Run the compiled kernel artifact on both js-browser and wasm32 backends to verify correctness by execution, not compilation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kernelVersion: reqStr(),
    backendJsBrowser: reqBool(),
    backendWasm32: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigration = defineCreateObjectAction({
  objectType: objMigrationArtifact,
  apiName: "apply-migration",
  displayName: "Apply Migration",
  description: "Apply a versioned EDN migration artifact to the target bounded index or search machinery environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationVersion: reqStr(),
    migrationType: reqStr(),
    isApplied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "activate-validation-rule",
  displayName: "Activate Validation Rule",
  description: "Activate a validation rule by binding its SHA-256 digest to VALIDATE_AND_EXECUTE execution mode and setting egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    lastEvaluatedTimestamp: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
