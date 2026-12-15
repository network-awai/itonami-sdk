import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/itonami-sdk under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMstRecord = defineObject({
  apiName: "MstRecord",
  displayName: "MST Record",
  pluralDisplayName: "MST Records",
  description: "A Merkle Sparse Tree record stored on an AT Protocol Personal Data Server.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    collectionName: str(),
    recordKey: str(),
    version: int(),
    isAnchored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpfsBlob = defineObject({
  apiName: "IpfsBlob",
  displayName: "IPFS Blob",
  pluralDisplayName: "IPFS Blobs",
  description: "An immutable content-addressed blob stored in IPFS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    sizeBytes: int(),
    mimeType: str(),
    encryptionMode: str(),
    uploadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objL2Anchor = defineObject({
  apiName: "L2Anchor",
  displayName: "L2 Anchor",
  pluralDisplayName: "L2 Anchors",
  description: "An on-chain anchor transaction on Base L2 committing a set of MST roots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    blockNumber: int(),
    mstRoot: str(),
    gasUsed: dbl(),
    anchoredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterRider = defineObject({
  apiName: "CharterRider",
  displayName: "Charter Rider",
  pluralDisplayName: "Charter Riders",
  description: "A governance rider attached to the charter for compliance gating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riderId: str(),
    clauseText: str(),
    complianceStatus: str(),
    effectiveFrom: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentFlow = defineObject({
  apiName: "PaymentFlow",
  displayName: "Payment Flow",
  pluralDisplayName: "Payment Flows",
  description: "An on-chain or off-chain payment flow managed through the pay/paymaster modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromDid: str(),
    toDid: str(),
    amountWei: dbl(),
    flowType: str(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBiometricSignal = defineObject({
  apiName: "BiometricSignal",
  displayName: "Biometric Signal",
  pluralDisplayName: "Biometric Signals",
  description: "A biometric identity signal used for eligibility and integration checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    confidenceScore: dbl(),
    eligibilityResult: str(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMstRecordAnchoredBy = defineLink({
  apiName: "mstRecordAnchoredBy",
  one: {
    object: objMstRecord,
    metadata: {
      apiName: "anchoredRecords",
      displayName: "anchoredRecords",
      pluralDisplayName: "anchoredRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objL2Anchor,
    metadata: {
      apiName: "anchor",
      displayName: "anchor",
      pluralDisplayName: "anchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMstRecordReferencesBlob = defineLink({
  apiName: "mstRecordReferencesBlob",
  one: {
    object: objMstRecord,
    metadata: {
      apiName: "referencingRecords",
      displayName: "referencingRecords",
      pluralDisplayName: "referencingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpfsBlob,
    metadata: {
      apiName: "blob",
      displayName: "blob",
      pluralDisplayName: "blob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterRiderGatesRecord = defineLink({
  apiName: "charterRiderGatesRecord",
  one: {
    object: objCharterRider,
    metadata: {
      apiName: "gatedRecords",
      displayName: "gatedRecords",
      pluralDisplayName: "gatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMstRecord,
    metadata: {
      apiName: "governingRider",
      displayName: "governingRider",
      pluralDisplayName: "governingRider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPaymentFlowInitiatedBy = defineLink({
  apiName: "paymentFlowInitiatedBy",
  one: {
    object: objPaymentFlow,
    metadata: {
      apiName: "initiatingSignals",
      displayName: "initiatingSignals",
      pluralDisplayName: "initiatingSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBiometricSignal,
    metadata: {
      apiName: "flow",
      displayName: "flow",
      pluralDisplayName: "flow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkL2AnchorCoversBlob = defineLink({
  apiName: "l2AnchorCoversBlob",
  one: {
    object: objL2Anchor,
    metadata: {
      apiName: "coveredBlobs",
      displayName: "coveredBlobs",
      pluralDisplayName: "coveredBlobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpfsBlob,
    metadata: {
      apiName: "coveringAnchor",
      displayName: "coveringAnchor",
      pluralDisplayName: "coveringAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAnchorMstRecord = defineCreateObjectAction({
  objectType: objMstRecord,
  apiName: "anchor-mst-record",
  displayName: "Anchor MST Record",
  description: "Submits the current MST root to Base L2 and links the resulting anchor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    did: reqStr(),
    collectionName: reqStr(),
    recordKey: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUploadEncryptedBlob = defineCreateObjectAction({
  objectType: objIpfsBlob,
  apiName: "upload-encrypted-blob",
  displayName: "Upload Encrypted Blob",
  description: "Encrypts and uploads a blob to IPFS with PQ or hybrid encryption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    sizeBytes: reqInt(),
    mimeType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCharterCompliance = defineCreateObjectAction({
  objectType: objCharterRider,
  apiName: "evaluate-charter-compliance",
  displayName: "Evaluate Charter Compliance",
  description: "Runs the compliance gate against a rider and updates its status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riderId: reqStr(),
    clauseText: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettlePaymentFlow = defineCreateObjectAction({
  objectType: objPaymentFlow,
  apiName: "settle-payment-flow",
  displayName: "Settle Payment Flow",
  description: "Executes the on-chain settlement for a pending payment flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fromDid: reqStr(),
    toDid: reqStr(),
    amountWei: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBiometricEligibility = defineCreateObjectAction({
  objectType: objBiometricSignal,
  apiName: "verify-biometric-eligibility",
  displayName: "Verify Biometric Eligibility",
  description: "Re-evaluates a biometric signal against integration eligibility rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    confidenceScore: reqDbl(),
    eligibilityResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
