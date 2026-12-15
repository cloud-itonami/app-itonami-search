import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-search under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSearchDocument = defineObject({
  apiName: "SearchDocument",
  displayName: "Search Document",
  pluralDisplayName: "Search Documents",
  description: "A document record in the in-memory corpus indexed by search.model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    body: str(),
    indexedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundedIndex = defineObject({
  apiName: "BoundedIndex",
  displayName: "Bounded Index",
  pluralDisplayName: "Bounded Indexs",
  description: "The name-keyed document registry and closed field-weight table from bounded_index.kotoba.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryCount: int(),
    isClosed: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostingsPlane = defineObject({
  apiName: "PostingsPlane",
  displayName: "Postings Serving Plane",
  pluralDisplayName: "Postings Serving Planes",
  description: "The :search serving plane mapping terms to sorted doc-ids with AND-by-intersection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    termCount: int(),
    queryCost: dbl(),
    rebuiltAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundedSearchKernel = defineObject({
  apiName: "BoundedSearchKernel",
  displayName: "Bounded Search Kernel",
  pluralDisplayName: "Bounded Search Kernels",
  description: "The capability-free search kernel from bounded_search.kotoba, compiled and verified on both backends.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backend: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A validation rule from validate.cljk or validate.kotoba enforcing model invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleSource: str(),
    isActive: bool(),
    lastCheckedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationArtifact = defineObject({
  apiName: "MigrationArtifact",
  displayName: "Migration Artifact",
  pluralDisplayName: "Migration Artifacts",
  description: "A versioned migration EDN file describing schema or structure changes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    version: int(),
    appliedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentBelongsToIndex = defineLink({
  apiName: "documentBelongsToIndex",
  one: {
    object: objSearchDocument,
    metadata: {
      apiName: "indexedDocuments",
      displayName: "indexedDocuments",
      pluralDisplayName: "indexedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "owningIndex",
      displayName: "owningIndex",
      pluralDisplayName: "owningIndex",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostingsPlaneServesIndex = defineLink({
  apiName: "postingsPlaneServesIndex",
  one: {
    object: objPostingsPlane,
    metadata: {
      apiName: "servedIndexes",
      displayName: "servedIndexes",
      pluralDisplayName: "servedIndexes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "servingPlane",
      displayName: "servingPlane",
      pluralDisplayName: "servingPlane",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKernelValidatesKernel = defineLink({
  apiName: "kernelValidatesKernel",
  one: {
    object: objBoundedSearchKernel,
    metadata: {
      apiName: "validatedIndexes",
      displayName: "validatedIndexes",
      pluralDisplayName: "validatedIndexes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "validatingKernel",
      displayName: "validatingKernel",
      pluralDisplayName: "validatingKernel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleGovernsDocument = defineLink({
  apiName: "ruleGovernsDocument",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "governedDocuments",
      displayName: "governedDocuments",
      pluralDisplayName: "governedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSearchDocument,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationModifiesIndex = defineLink({
  apiName: "migrationModifiesIndex",
  one: {
    object: objMigrationArtifact,
    metadata: {
      apiName: "modifiedIndexes",
      displayName: "modifiedIndexes",
      pluralDisplayName: "modifiedIndexes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedIndex,
    metadata: {
      apiName: "modifyingMigration",
      displayName: "modifyingMigration",
      pluralDisplayName: "modifyingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRebuildPostingsPlane = defineCreateObjectAction({
  objectType: objPostingsPlane,
  apiName: "rebuild-postings-plane",
  displayName: "Rebuild Postings Plane",
  description: "Rebuild the postings serving plane from documents or datoms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    termCount: reqInt(),
    queryCost: reqDbl(),
    rebuiltAt: reqTs(),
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
  description: "Run the compiled kernel artifact on the target backend to verify correctness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backend: reqStr(),
    isVerified: reqBool(),
    verifiedAt: reqTs(),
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
  description: "Apply a versioned migration EDN to the bounded index structure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    version: reqInt(),
    appliedAt: reqTs(),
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
  description: "Enable enforcement of a validation rule against search documents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleSource: reqStr(),
    isActive: reqBool(),
    lastCheckedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIndexSearchDocument = defineCreateObjectAction({
  objectType: objSearchDocument,
  apiName: "index-search-document",
  displayName: "Index Search Document",
  description: "Add or update a document in the in-memory corpus for scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    body: reqStr(),
    indexedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
