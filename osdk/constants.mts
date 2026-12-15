export const REPO_FULL_NAME = "cloud-itonami/app-itonami-webmk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-webmk-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.webmarketingproposal" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWebmk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Web Marketing Proposal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the webmk actor that drafts, scores, stores, and delivers web-marketing proposals for business entities via XRPC." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/web-marketing-proposal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketingProposal": "proposalId",
  "BusinessEntity": "entityId",
  "ProposalDelivery": "deliveryId",
  "AuditEntry": "auditId",
  "ProposalScore": "scoreId"
} as const;
export const ACTION_BINDINGS = {
  "create-proposal": {
    "objectType": "MarketingProposal",
    "primaryKey": "proposalId"
  },
  "deliver-proposal": {
    "objectType": "ProposalDelivery",
    "primaryKey": "deliveryId"
  },
  "score-proposal": {
    "objectType": "ProposalScore",
    "primaryKey": "scoreId"
  },
  "register-business-entity": {
    "objectType": "BusinessEntity",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditEntry",
    "primaryKey": "auditId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
