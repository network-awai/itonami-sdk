import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace anchorMstRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionName: {
      displayName: 'CollectionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    did: {
      displayName: 'Did';
      multiplicity: false;
      nullable: false;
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
    isAnchored: {
      displayName: 'IsAnchored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordKey: {
      displayName: 'RecordKey';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Submits the current MST root to Base L2 and links the resulting anchor.
   */
  export interface Params {
    readonly collectionName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly did: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnchored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits the current MST root to Base L2 and links the resulting anchor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: anchorMstRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<anchorMstRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits the current MST root to Base L2 and links the resulting anchor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} collectionName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} did
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnchored]
 * @param {ActionParam.PrimitiveType<"string">} recordKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [version]
 */
export interface anchorMstRecord extends ActionDefinition<anchorMstRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'anchorMstRecord';
    description: 'Submits the current MST root to Base L2 and links the resulting anchor.';
    displayName: 'Anchor MST Record';
    modifiedEntities: {
      MstRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: anchorMstRecord.ParamsDefinition;
    rid: 'ri.action.anchor-mst-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'anchor-mst-record';

    signatures: anchorMstRecord.Signatures;
  };
  apiName: 'anchorMstRecord';
  type: 'action';
  unsanitizedApiName: 'anchor-mst-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const anchorMstRecord: anchorMstRecord = {
  apiName: 'anchorMstRecord',
  type: 'action',
  unsanitizedApiName: 'anchor-mst-record',
  osdkMetadata: $osdkMetadata,
};
