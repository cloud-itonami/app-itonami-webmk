<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-webmk — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-webmk-v1`
- **Display Name**: Web-Marketing Proposal Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `webmkWebMarketingProposalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `webmkWebMarketingProposalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `BusinessEntity` (PK: `entityId`) — A registered business entity for which web-marketing proposals are drafted.
- `MarketingProposal` (PK: `proposalId`) — A drafted web-marketing proposal containing strategy, copy, and scoring metadata.
- `ProposalScore` (PK: `scoreId`) — A scored evaluation of a marketing proposal draft.
- `ProposalDelivery` (PK: `deliveryId`) — A record of a proposal being delivered via XRPC to the target endpoint.
- `AuditEntry` (PK: `auditId`) — An immutable audit log entry recording governance actions on proposals.
