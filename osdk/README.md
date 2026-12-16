<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/org-babashka-nbb — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-org-babashka-nbb-v1`
- **Display Name**: Kotoba NBB Script Engine
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaNbbEngineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaNbbEngineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 31 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ScriptArtifact` (PK: `entityId`) — A .cljk or .cljs source file that can be executed by the NBB engine, including examples, library modules, and user scripts.
- `RuntimeTarget` (PK: `entityId`) — A JavaScript runtime or platform (Node, Deno, Bun, Electron, etc.) that can host NBB-compiled scripts.
- `BuildPipeline` (PK: `entityId`) — A shadow-cljs or custom build configuration that compiles .cljk sources into JavaScript bundles for a target runtime.
- `UpstreamPatch` (PK: `entityId`) — A patch applied on top of an upstream babashka/nbb tag to enable .cljk classpath resolution or other kotoba-specific modifications.
- `DependencyCoord` (PK: `entityId`) — A Maven or npm dependency coordinate declared in deps.edn, bb.edn, or package.json that the NBB engine resolves at build or runtime.
- `DocSection` (PK: `entityId`) — A documentation file or section under doc/ that describes usage, examples, or integration guides for a runtime target or feature.
