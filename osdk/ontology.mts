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

export const objMstRecord = defineObject({
  apiName: "MstRecord",
  displayName: "MST Record",
  pluralDisplayName: "MST Records",
  description: "A Merkle Sparse Tree record representing versioned state in the AT Protocol Personal Data Store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    collectionName: str(),
    recordKey: str(),
    version: int(),
    lastModifiedAt: ts(),
    isImmutable: bool(),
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

export const objIpfsBlob = defineObject({
  apiName: "IpfsBlob",
  displayName: "IPFS Blob",
  pluralDisplayName: "IPFS Blobs",
  description: "An immutable content-addressed blob stored on IPFS, referenced by MST records or charter riders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    sizeBytes: int(),
    encryptionScheme: str(),
    uploadedAt: ts(),
    isEncrypted: bool(),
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

export const objL2Anchor = defineObject({
  apiName: "L2Anchor",
  displayName: "L2 Anchor",
  pluralDisplayName: "L2 Anchors",
  description: "An on-chain Base L2 transaction that anchors an MST root or IPFS CID to the settlement layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    blockNumber: int(),
    anchoredCid: str(),
    anchoredAt: ts(),
    gasUsedWei: dbl(),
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

export const objBiometricSignal = defineObject({
  apiName: "BiometricSignal",
  displayName: "Biometric Signal",
  pluralDisplayName: "Biometric Signals",
  description: "A post-quantum biometric eligibility signal used for identity verification in the substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    signalType: str(),
    confidenceScore: dbl(),
    isEligible: bool(),
    evaluatedAt: ts(),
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

export const objCharterRider = defineObject({
  apiName: "CharterRider",
  displayName: "Charter Rider",
  pluralDisplayName: "Charter Riders",
  description: "A governance artifact encoding a charter amendment or compliance rule within the kotoba substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riderVersion: int(),
    complianceStatus: str(),
    enactedAt: ts(),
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

export const objPaymentFlow = defineObject({
  apiName: "PaymentFlow",
  displayName: "Payment Flow",
  pluralDisplayName: "Payment Flows",
  description: "A settlement-layer payment transaction managed through the paymaster and pay modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromDid: str(),
    toDid: str(),
    amountWei: dbl(),
    status: str(),
    settledAt: ts(),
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

export const linkMstRecordAnchoredByL2Anchor = defineLink({
  apiName: "mstRecordAnchoredByL2Anchor",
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

export const linkMstRecordReferencesIpfsBlob = defineLink({
  apiName: "mstRecordReferencesIpfsBlob",
  one: {
    object: objMstRecord,
    metadata: {
      apiName: "referencedBlobs",
      displayName: "referencedBlobs",
      pluralDisplayName: "referencedBlobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpfsBlob,
    metadata: {
      apiName: "referencingRecord",
      displayName: "referencingRecord",
      pluralDisplayName: "referencingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterRiderGovernsMstRecord = defineLink({
  apiName: "charterRiderGovernsMstRecord",
  one: {
    object: objCharterRider,
    metadata: {
      apiName: "governedRecordsList",
      displayName: "governedRecordsList",
      pluralDisplayName: "governedRecordsList",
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

export const linkBiometricSignalEligibleForPaymentFlow = defineLink({
  apiName: "biometricSignalEligibleForPaymentFlow",
  one: {
    object: objBiometricSignal,
    metadata: {
      apiName: "eligiblePaymentFlows",
      displayName: "eligiblePaymentFlows",
      pluralDisplayName: "eligiblePaymentFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentFlow,
    metadata: {
      apiName: "eligibilitySignal",
      displayName: "eligibilitySignal",
      pluralDisplayName: "eligibilitySignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterRiderAuthorizesPaymentFlow = defineLink({
  apiName: "charterRiderAuthorizesPaymentFlow",
  one: {
    object: objCharterRider,
    metadata: {
      apiName: "authorizedPaymentFlows",
      displayName: "authorizedPaymentFlows",
      pluralDisplayName: "authorizedPaymentFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentFlow,
    metadata: {
      apiName: "authorizingRider",
      displayName: "authorizingRider",
      pluralDisplayName: "authorizingRider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiSubstrateToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSubstrateGovernedRecords",
      displayName: "itonamiSubstrateGovernedRecords",
      pluralDisplayName: "itonamiSubstrateGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMstRecord,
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
  apiName: "itonamiSubstrateToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSubstrateDomainItems",
      displayName: "itonamiSubstrateDomainItems",
      pluralDisplayName: "itonamiSubstrateDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMstRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAnchorMstRecord = defineCreateObjectAction({
  objectType: objL2Anchor,
  apiName: "anchor-mst-record",
  displayName: "Anchor MST Record",
  description: "Creates an L2 anchor linking an MST record root to the Base L2 settlement layer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    txHash: reqStr(),
    blockNumber: reqInt(),
    anchoredCid: reqStr(),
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
  description: "Runs the charter compliance gate against a rider and updates its compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riderVersion: reqInt(),
    complianceStatus: reqStr(),
    enactedAt: reqTs(),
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
  description: "Executes settlement of a payment flow through the paymaster module.",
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

export const actionUploadEncryptedBlob = defineCreateObjectAction({
  objectType: objIpfsBlob,
  apiName: "upload-encrypted-blob",
  displayName: "Upload Encrypted Blob",
  description: "Encrypts and uploads a blob to IPFS using post-quantum key derivation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    sizeBytes: reqInt(),
    encryptionScheme: reqStr(),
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
  description: "Evaluates a biometric signal against eligibility thresholds and updates the eligibility flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    did: reqStr(),
    signalType: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
