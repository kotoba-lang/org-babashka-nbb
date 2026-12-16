import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteRuntimeTarget {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    docPath: {
      displayName: 'DocPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    runtimeVersion: {
      displayName: 'RuntimeVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supportsBundling: {
      displayName: 'SupportsBundling';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    supportsFfi: {
      displayName: 'SupportsFfi';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    targetName: {
      displayName: 'TargetName';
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
   * Mark a runtime target as officially supported and link it to its documentation and build pipeline.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly docPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtimeVersion: ActionParam.PrimitiveType<'string'>;

    readonly supportsBundling?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly supportsFfi: ActionParam.PrimitiveType<'boolean'>;

    readonly targetName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a runtime target as officially supported and link it to its documentation and build pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteRuntimeTarget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteRuntimeTarget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a runtime target as officially supported and link it to its documentation and build pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [docPath]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} runtimeVersion
 * @param {ActionParam.PrimitiveType<"boolean">} [supportsBundling]
 * @param {ActionParam.PrimitiveType<"boolean">} supportsFfi
 * @param {ActionParam.PrimitiveType<"string">} targetName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteRuntimeTarget extends ActionDefinition<promoteRuntimeTarget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteRuntimeTarget';
    description: 'Mark a runtime target as officially supported and link it to its documentation and build pipeline.';
    displayName: 'Promote Runtime Target';
    modifiedEntities: {
      RuntimeTarget: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteRuntimeTarget.ParamsDefinition;
    rid: 'ri.action.promote-runtime-target';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-runtime-target';

    signatures: promoteRuntimeTarget.Signatures;
  };
  apiName: 'promoteRuntimeTarget';
  type: 'action';
  unsanitizedApiName: 'promote-runtime-target';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteRuntimeTarget: promoteRuntimeTarget = {
  apiName: 'promoteRuntimeTarget',
  type: 'action',
  unsanitizedApiName: 'promote-runtime-target',
  osdkMetadata: $osdkMetadata,
};
