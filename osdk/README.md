<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-search — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-search-v1`
- **Display Name**: Bounded Search Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `boundedSearchOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `boundedSearchOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BoundedIndex` (PK: `entityId`) — A name-keyed document registry with a closed field-weight table, bounded to 31 entries per the kotoba typed-map constraint.
- `BoundedSearchKernel` (PK: `entityId`) — A capability-free kernel compiled by amu and verified by running on both js-browser and wasm32 backends.
- `PostingsPlane` (PK: `entityId`) — The serving plane mapping terms to sorted document IDs, supporting AND-by-intersection queries rebuildable from documents or datoms.
- `SearchDocument` (PK: `entityId`) — An indexed document record containing title and body fields, scored by the search model over the corpus.
- `ValidationRule` (PK: `entityId`) — A governed validation rule binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE execution modes via SHA-256 digest.
- `MigrationArtifact` (PK: `entityId`) — A versioned EDN migration artifact for bounded index and search machinery transitions.
