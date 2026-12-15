import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settlePaymentFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountWei: {
      displayName: 'AmountWei';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    flowType: {
      displayName: 'FlowType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    fromDid: {
      displayName: 'FromDid';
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
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    toDid: {
      displayName: 'ToDid';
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
   * Executes the on-chain settlement for a pending payment flow.
   */
  export interface Params {
    readonly amountWei: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowType?: ActionParam.PrimitiveType<'string'> | null;

    readonly fromDid: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly toDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the on-chain settlement for a pending payment flow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settlePaymentFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settlePaymentFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the on-chain settlement for a pending payment flow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountWei
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flowType]
 * @param {ActionParam.PrimitiveType<"string">} fromDid
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} toDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settlePaymentFlow extends ActionDefinition<settlePaymentFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settlePaymentFlow';
    description: 'Executes the on-chain settlement for a pending payment flow.';
    displayName: 'Settle Payment Flow';
    modifiedEntities: {
      PaymentFlow: {
        created: true;
        modified: false;
      };
    };
    parameters: settlePaymentFlow.ParamsDefinition;
    rid: 'ri.action.settle-payment-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-payment-flow';

    signatures: settlePaymentFlow.Signatures;
  };
  apiName: 'settlePaymentFlow';
  type: 'action';
  unsanitizedApiName: 'settle-payment-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const settlePaymentFlow: settlePaymentFlow = {
  apiName: 'settlePaymentFlow',
  type: 'action',
  unsanitizedApiName: 'settle-payment-flow',
  osdkMetadata: $osdkMetadata,
};
