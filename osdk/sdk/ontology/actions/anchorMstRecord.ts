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
    anchoredAt: {
      displayName: 'AnchoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    anchoredCid: {
      displayName: 'AnchoredCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockNumber: {
      displayName: 'BlockNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    gasUsedWei: {
      displayName: 'GasUsedWei';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    txHash: {
      displayName: 'TxHash';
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
   * Creates an L2 anchor linking an MST record root to the Base L2 settlement layer.
   */
  export interface Params {
    readonly anchoredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly anchoredCid: ActionParam.PrimitiveType<'string'>;

    readonly blockNumber: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gasUsedWei?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly txHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an L2 anchor linking an MST record root to the Base L2 settlement layer.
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
 * Creates an L2 anchor linking an MST record root to the Base L2 settlement layer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [anchoredAt]
 * @param {ActionParam.PrimitiveType<"string">} anchoredCid
 * @param {ActionParam.PrimitiveType<"integer">} blockNumber
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [gasUsedWei]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} txHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface anchorMstRecord extends ActionDefinition<anchorMstRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'anchorMstRecord';
    description: 'Creates an L2 anchor linking an MST record root to the Base L2 settlement layer.';
    displayName: 'Anchor MST Record';
    modifiedEntities: {
      L2Anchor: {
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
