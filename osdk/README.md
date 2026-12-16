<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/itonami-sdk — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-itonami-sdk-v1`
- **Display Name**: Itonami Substrate Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiSubstrateToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiSubstrateToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MstRecord` (PK: `entityId`) — A Merkle Sparse Tree record representing versioned state in the AT Protocol Personal Data Store.
- `IpfsBlob` (PK: `entityId`) — An immutable content-addressed blob stored on IPFS, referenced by MST records or charter riders.
- `L2Anchor` (PK: `entityId`) — An on-chain Base L2 transaction that anchors an MST root or IPFS CID to the settlement layer.
- `BiometricSignal` (PK: `entityId`) — A post-quantum biometric eligibility signal used for identity verification in the substrate.
- `CharterRider` (PK: `entityId`) — A governance artifact encoding a charter amendment or compliance rule within the kotoba substrate.
- `PaymentFlow` (PK: `entityId`) — A settlement-layer payment transaction managed through the paymaster and pay modules.
