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

export const objScriptArtifact = defineObject({
  apiName: "ScriptArtifact",
  displayName: "Script Artifact",
  pluralDisplayName: "Script Artifacts",
  description: "A .cljk or .cljs source file that can be executed by the NBB engine, including examples, library modules, and user scripts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    sourceExtension: str(),
    namespace: str(),
    isExample: bool(),
    lineCount: int(),
    lastModified: ts(),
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

export const objRuntimeTarget = defineObject({
  apiName: "RuntimeTarget",
  displayName: "Runtime Target",
  pluralDisplayName: "Runtime Targets",
  description: "A JavaScript runtime or platform (Node, Deno, Bun, Electron, etc.) that can host NBB-compiled scripts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetName: str(),
    runtimeVersion: str(),
    supportsFfi: bool(),
    supportsBundling: bool(),
    docPath: str(),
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

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "A shadow-cljs or custom build configuration that compiles .cljk sources into JavaScript bundles for a target runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    outputFormat: str(),
    sourceMapEnabled: bool(),
    buildDurationMs: dbl(),
    lastRun: ts(),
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

export const objUpstreamPatch = defineObject({
  apiName: "UpstreamPatch",
  displayName: "Upstream Patch",
  pluralDisplayName: "Upstream Patchs",
  description: "A patch applied on top of an upstream babashka/nbb tag to enable .cljk classpath resolution or other kotoba-specific modifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patchId: str(),
    upstreamTag: str(),
    upstreamCommit: str(),
    lineCount: int(),
    appliedDate: ts(),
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

export const objDependencyCoord = defineObject({
  apiName: "DependencyCoord",
  displayName: "Dependency Coordinate",
  pluralDisplayName: "Dependency Coordinates",
  description: "A Maven or npm dependency coordinate declared in deps.edn, bb.edn, or package.json that the NBB engine resolves at build or runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupId: str(),
    artifactId: str(),
    version: str(),
    sourceType: str(),
    isBundled: bool(),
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

export const objDocSection = defineObject({
  apiName: "DocSection",
  displayName: "Documentation Section",
  pluralDisplayName: "Documentation Sections",
  description: "A documentation file or section under doc/ that describes usage, examples, or integration guides for a runtime target or feature.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    docPath: str(),
    title: str(),
    wordCount: int(),
    hasCodeExamples: bool(),
    lastUpdated: ts(),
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

export const linkScriptRunsOnTarget = defineLink({
  apiName: "scriptRunsOnTarget",
  one: {
    object: objScriptArtifact,
    metadata: {
      apiName: "targetRecords",
      displayName: "targetRecords",
      pluralDisplayName: "targetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeTarget,
    metadata: {
      apiName: "scriptRecords",
      displayName: "scriptRecords",
      pluralDisplayName: "scriptRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScriptBuiltByPipeline = defineLink({
  apiName: "scriptBuiltByPipeline",
  one: {
    object: objScriptArtifact,
    metadata: {
      apiName: "pipelineRecords",
      displayName: "pipelineRecords",
      pluralDisplayName: "pipelineRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildPipeline,
    metadata: {
      apiName: "scriptRecords",
      displayName: "scriptRecords",
      pluralDisplayName: "scriptRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineResolvesDep = defineLink({
  apiName: "pipelineResolvesDep",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "depRecords",
      displayName: "depRecords",
      pluralDisplayName: "depRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyCoord,
    metadata: {
      apiName: "pipelineRecords",
      displayName: "pipelineRecords",
      pluralDisplayName: "pipelineRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatchModifiesEngine = defineLink({
  apiName: "patchModifiesEngine",
  one: {
    object: objUpstreamPatch,
    metadata: {
      apiName: "pipelineRecords",
      displayName: "pipelineRecords",
      pluralDisplayName: "pipelineRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildPipeline,
    metadata: {
      apiName: "patchRecords",
      displayName: "patchRecords",
      pluralDisplayName: "patchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocCoversTarget = defineLink({
  apiName: "docCoversTarget",
  one: {
    object: objDocSection,
    metadata: {
      apiName: "targetRecords",
      displayName: "targetRecords",
      pluralDisplayName: "targetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeTarget,
    metadata: {
      apiName: "docRecords",
      displayName: "docRecords",
      pluralDisplayName: "docRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaNbbEngineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaNbbEngineGovernedRecords",
      displayName: "kotobaNbbEngineGovernedRecords",
      pluralDisplayName: "kotobaNbbEngineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScriptArtifact,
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
  apiName: "kotobaNbbEngineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaNbbEngineDomainItems",
      displayName: "kotobaNbbEngineDomainItems",
      pluralDisplayName: "kotobaNbbEngineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScriptArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterScriptArtifact = defineCreateObjectAction({
  objectType: objScriptArtifact,
  apiName: "register-script-artifact",
  displayName: "Register Script Artifact",
  description: "Register a new .cljk or .cljs source file as a tracked script artifact with namespace and metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    sourceExtension: reqStr(),
    namespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRuntimeTarget = defineCreateObjectAction({
  objectType: objRuntimeTarget,
  apiName: "promote-runtime-target",
  displayName: "Promote Runtime Target",
  description: "Mark a runtime target as officially supported and link it to its documentation and build pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetName: reqStr(),
    runtimeVersion: reqStr(),
    supportsFfi: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyUpstreamPatch = defineCreateObjectAction({
  objectType: objUpstreamPatch,
  apiName: "apply-upstream-patch",
  displayName: "Apply Upstream Patch",
  description: "Record a new patch applied on top of an upstream babashka/nbb tag, including commit SHA and line count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patchId: reqStr(),
    upstreamTag: reqStr(),
    upstreamCommit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveDependency = defineCreateObjectAction({
  objectType: objDependencyCoord,
  apiName: "resolve-dependency",
  displayName: "Resolve Dependency",
  description: "Resolve and pin a Maven or npm dependency coordinate used by the build pipeline or runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    groupId: reqStr(),
    artifactId: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDocSection = defineCreateObjectAction({
  objectType: objDocSection,
  apiName: "publish-doc-section",
  displayName: "Publish Doc Section",
  description: "Publish or update a documentation section and associate it with the relevant runtime targets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    docPath: reqStr(),
    title: reqStr(),
    wordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
