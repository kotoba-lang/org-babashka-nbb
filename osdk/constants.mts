export const REPO_FULL_NAME = "kotoba-lang/org-babashka-nbb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-org-babashka-nbb-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kotobanbbengine" as const;
export const ONTOLOGY_API_NAME = "kotobaLangOrgBabashkaNbb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba NBB Script Engine" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba-lang NBB fork that executes Clojure-shaped .cljk scripts via the SCI backend, covering script artifacts, runtime targets, build pipelines, and upstream patch provenance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaNbbEngineToRepositoryAnchor",
    "fromObject": "ScriptArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaNbbEngineToCanonicalParent",
    "fromObject": "ScriptArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 31 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-nbb-engine-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScriptArtifact": "entityId",
  "RuntimeTarget": "entityId",
  "BuildPipeline": "entityId",
  "UpstreamPatch": "entityId",
  "DependencyCoord": "entityId",
  "DocSection": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-script-artifact": {
    "objectType": "ScriptArtifact",
    "primaryKey": "entityId"
  },
  "promote-runtime-target": {
    "objectType": "RuntimeTarget",
    "primaryKey": "entityId"
  },
  "apply-upstream-patch": {
    "objectType": "UpstreamPatch",
    "primaryKey": "entityId"
  },
  "resolve-dependency": {
    "objectType": "DependencyCoord",
    "primaryKey": "entityId"
  },
  "publish-doc-section": {
    "objectType": "DocSection",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
