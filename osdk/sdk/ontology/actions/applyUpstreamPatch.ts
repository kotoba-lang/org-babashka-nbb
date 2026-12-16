import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyUpstreamPatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedDate: {
      displayName: 'AppliedDate';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lineCount: {
      displayName: 'LineCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patchId: {
      displayName: 'PatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    upstreamCommit: {
      displayName: 'UpstreamCommit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    upstreamTag: {
      displayName: 'UpstreamTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new patch applied on top of an upstream babashka/nbb tag, including commit SHA and line count.
   */
  export interface Params {
    readonly appliedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lineCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly patchId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upstreamCommit: ActionParam.PrimitiveType<'string'>;

    readonly upstreamTag: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new patch applied on top of an upstream babashka/nbb tag, including commit SHA and line count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyUpstreamPatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyUpstreamPatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new patch applied on top of an upstream babashka/nbb tag, including commit SHA and line count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appliedDate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [lineCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} patchId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} upstreamCommit
 * @param {ActionParam.PrimitiveType<"string">} upstreamTag
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyUpstreamPatch extends ActionDefinition<applyUpstreamPatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyUpstreamPatch';
    description: 'Record a new patch applied on top of an upstream babashka/nbb tag, including commit SHA and line count.';
    displayName: 'Apply Upstream Patch';
    modifiedEntities: {
      UpstreamPatch: {
        created: true;
        modified: false;
      };
    };
    parameters: applyUpstreamPatch.ParamsDefinition;
    rid: 'ri.action.apply-upstream-patch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-upstream-patch';

    signatures: applyUpstreamPatch.Signatures;
  };
  apiName: 'applyUpstreamPatch';
  type: 'action';
  unsanitizedApiName: 'apply-upstream-patch';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyUpstreamPatch: applyUpstreamPatch = {
  apiName: 'applyUpstreamPatch',
  type: 'action',
  unsanitizedApiName: 'apply-upstream-patch',
  osdkMetadata: $osdkMetadata,
};
