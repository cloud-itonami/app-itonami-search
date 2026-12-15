export const REPO_FULL_NAME = "cloud-itonami/app-itonami-search" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-search-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamisearch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSearch" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Search Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba-lang/search portable CLJC model, its Kotoba bounded kernels, and the postings-based serving plane." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-search-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SearchDocument": "entityId",
  "BoundedIndex": "entityId",
  "PostingsPlane": "entityId",
  "BoundedSearchKernel": "entityId",
  "ValidationRule": "entityId",
  "MigrationArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "rebuild-postings-plane": {
    "objectType": "PostingsPlane",
    "primaryKey": "entityId"
  },
  "verify-bounded-kernel": {
    "objectType": "BoundedSearchKernel",
    "primaryKey": "entityId"
  },
  "apply-migration": {
    "objectType": "MigrationArtifact",
    "primaryKey": "entityId"
  },
  "activate-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  },
  "index-search-document": {
    "objectType": "SearchDocument",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
