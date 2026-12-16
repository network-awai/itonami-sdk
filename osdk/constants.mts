export const REPO_FULL_NAME = "network-awai/itonami-sdk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-itonami-sdk-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamisubstrate" as const;
export const ONTOLOGY_API_NAME = "networkAwaiItonamiSdk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Substrate Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the kotoba substrate SDK covering AT Protocol MST records, IPFS blobs, L2 anchors, biometric signals, charter compliance, and payment flows." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiSubstrateToRepositoryAnchor",
    "fromObject": "MstRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiSubstrateToCanonicalParent",
    "fromObject": "MstRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-substrate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MstRecord": "entityId",
  "IpfsBlob": "entityId",
  "L2Anchor": "entityId",
  "BiometricSignal": "entityId",
  "CharterRider": "entityId",
  "PaymentFlow": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "anchor-mst-record": {
    "objectType": "L2Anchor",
    "primaryKey": "entityId"
  },
  "evaluate-charter-compliance": {
    "objectType": "CharterRider",
    "primaryKey": "entityId"
  },
  "settle-payment-flow": {
    "objectType": "PaymentFlow",
    "primaryKey": "entityId"
  },
  "upload-encrypted-blob": {
    "objectType": "IpfsBlob",
    "primaryKey": "entityId"
  },
  "verify-biometric-eligibility": {
    "objectType": "BiometricSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
