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
  description: "Common governed interface for cloud-itonami/app-itonami-webmk under ADR-2608130100 and ADR-0093.",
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

export const objMarketingProposal = defineObject({
  apiName: "MarketingProposal",
  displayName: "Marketing Proposal",
  pluralDisplayName: "Marketing Proposals",
  description: "A drafted web-marketing proposal containing strategy, copy, and scoring metadata.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    title: str(),
    strategySummary: str(),
    copyDraft: str(),
    scoreValue: dbl(),
    budgetAmount: dbl(),
    isDelivered: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessEntity = defineObject({
  apiName: "BusinessEntity",
  displayName: "Business Entity",
  pluralDisplayName: "Business Entitys",
  description: "The business for which a marketing proposal is drafted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    industryCode: str(),
    websiteUrl: str(),
    annualBudget: dbl(),
    isActive: bool(),
    auditId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProposalDelivery = defineObject({
  apiName: "ProposalDelivery",
  displayName: "Proposal Delivery",
  pluralDisplayName: "Proposal Deliverys",
  description: "A record of a proposal being delivered via XRPC or email.",
  primaryKeyPropertyApiName: "deliveryId",
  titlePropertyApiName: "deliveryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deliveryId: str(),
    deliveryChannel: str(),
    recipientAddress: str(),
    deliveredAt: ts(),
    isSuccessful: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEntry = defineObject({
  apiName: "AuditEntry",
  displayName: "Audit Entry",
  pluralDisplayName: "Audit Entrys",
  description: "An immutable audit log entry recording state transitions and actions.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    actionName: str(),
    actorDid: str(),
    occurredAt: ts(),
    payloadHash: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProposalScore = defineObject({
  apiName: "ProposalScore",
  displayName: "Proposal Score",
  pluralDisplayName: "Proposal Scores",
  description: "A scoring result attached to a marketing proposal evaluating quality and fit.",
  primaryKeyPropertyApiName: "scoreId",
  titlePropertyApiName: "scoreId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scoreId: str(),
    overallScore: dbl(),
    relevanceScore: dbl(),
    creativityScore: dbl(),
    scoredAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasProposal = defineLink({
  apiName: "hasProposal",
  one: {
    object: objBusinessEntity,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketingProposal,
    metadata: {
      apiName: "businessEntity",
      displayName: "businessEntity",
      pluralDisplayName: "businessEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasDelivery = defineLink({
  apiName: "hasDelivery",
  one: {
    object: objMarketingProposal,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProposalDelivery,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkHasScore = defineLink({
  apiName: "hasScore",
  one: {
    object: objMarketingProposal,
    metadata: {
      apiName: "scores",
      displayName: "scores",
      pluralDisplayName: "scores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProposalScore,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkHasAuditEntry = defineLink({
  apiName: "hasAuditEntry",
  one: {
    object: objMarketingProposal,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditEntry,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkAuditedBy = defineLink({
  apiName: "auditedBy",
  one: {
    object: objAuditEntry,
    metadata: {
      apiName: "auditedEntities",
      displayName: "auditedEntities",
      pluralDisplayName: "auditedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessEntity,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "auditId",
});

export const actionCreateProposal = defineCreateObjectAction({
  objectType: objMarketingProposal,
  apiName: "create-proposal",
  displayName: "Create Proposal",
  description: "Drafts a new web-marketing proposal for a given business entity, generating strategy and copy.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    title: reqStr(),
    strategySummary: reqStr(),
    copyDraft: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeliverProposal = defineCreateObjectAction({
  objectType: objProposalDelivery,
  apiName: "deliver-proposal",
  displayName: "Deliver Proposal",
  description: "Delivers an existing proposal to the recipient via XRPC or email channel.",
  status: "active",
  parameterConfiguration: {
    deliveryId: reqStr(),
    deliveryChannel: reqStr(),
    recipientAddress: reqStr(),
    deliveredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreProposal = defineCreateObjectAction({
  objectType: objProposalScore,
  apiName: "score-proposal",
  displayName: "Score Proposal",
  description: "Evaluates and scores a marketing proposal for quality, relevance, and creativity.",
  status: "active",
  parameterConfiguration: {
    scoreId: reqStr(),
    overallScore: reqDbl(),
    relevanceScore: reqDbl(),
    creativityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objBusinessEntity,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Registers a new business entity with industry classification and optional budget.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    industryCode: reqStr(),
    websiteUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit log entry for a state transition or action.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    actionName: reqStr(),
    actorDid: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
