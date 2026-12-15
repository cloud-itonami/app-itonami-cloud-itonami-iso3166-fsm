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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-fsm under ADR-2608130100 and ADR-0093.",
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

export const objProcurementStatute = defineObject({
  apiName: "ProcurementStatute",
  displayName: "Procurement Statute",
  pluralDisplayName: "Procurement Statutes",
  description: "A statutory provision from FSM Code or Financial Management Regulations governing public-sector procurement, sourced from fsmlaw.org or DOFA procurement pages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    codeTitle: str(),
    chapterNumber: int(),
    sectionRange: str(),
    operativeThreshold: dbl(),
    sourceUrl: str(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry lifecycle for a bidder entity, governed by the FSM market-entry governor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBidderEntity = defineObject({
  apiName: "BidderEntity",
  displayName: "Bidder Entity",
  pluralDisplayName: "Bidder Entitys",
  description: "A registered bidder or contractor participating in FSM public-sector procurement, tracked through the market-entry registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationNumber: str(),
    isCitizenBidder: bool(),
    bidPriceReductionEligible: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The FSM market-entry compliance governor actor instance that enforces statutory gates and phase transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    endpointUrl: str(),
    healthPath: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCatalogEntry = defineObject({
  apiName: "StatuteCatalogEntry",
  displayName: "Statute Catalog Entry",
  pluralDisplayName: "Statute Catalog Entrys",
  description: "A cataloged entry linking a statutory provision to a specific compliance gate or phase transition rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogKey: str(),
    gateType: str(),
    appliesToPhase: str(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFactRecord = defineObject({
  apiName: "CultureFactRecord",
  displayName: "Culture Fact Record",
  pluralDisplayName: "Culture Fact Records",
  description: "A cultural or contextual fact record from the culture-tx.edn data source, used for jurisdictional and contextual enrichment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factKey: str(),
    factValue: str(),
    jurisdictionLevel: str(),
    sourceEdnPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorEnforcesStatute = defineLink({
  apiName: "governorEnforcesStatute",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "enforcedStatutes",
      displayName: "enforcedStatutes",
      pluralDisplayName: "enforcedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementStatute,
    metadata: {
      apiName: "enforcingGovernors",
      displayName: "enforcingGovernors",
      pluralDisplayName: "enforcingGovernors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBidderTraversesPhase = defineLink({
  apiName: "bidderTraversesPhase",
  one: {
    object: objBidderEntity,
    metadata: {
      apiName: "currentPhases",
      displayName: "currentPhases",
      pluralDisplayName: "currentPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "traversingBidders",
      displayName: "traversingBidders",
      pluralDisplayName: "traversingBidders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteGatesPhase = defineLink({
  apiName: "statuteGatesPhase",
  one: {
    object: objProcurementStatute,
    metadata: {
      apiName: "gatedPhases",
      displayName: "gatedPhases",
      pluralDisplayName: "gatedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "gatingStatutes",
      displayName: "gatingStatutes",
      pluralDisplayName: "gatingStatutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryReferencesStatute = defineLink({
  apiName: "catalogEntryReferencesStatute",
  one: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "referencedStatutes",
      displayName: "referencedStatutes",
      pluralDisplayName: "referencedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementStatute,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureFactContextualizesBidder = defineLink({
  apiName: "cultureFactContextualizesBidder",
  one: {
    object: objCultureFactRecord,
    metadata: {
      apiName: "contextualizingFacts",
      displayName: "contextualizingFacts",
      pluralDisplayName: "contextualizingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBidderEntity,
    metadata: {
      apiName: "contextualizedBidders",
      displayName: "contextualizedBidders",
      pluralDisplayName: "contextualizedBidders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBidderEntity = defineCreateObjectAction({
  objectType: objBidderEntity,
  apiName: "register-bidder-entity",
  displayName: "Register Bidder Entity",
  description: "Registers a new bidder entity in the FSM market-entry registry, validating against Registrar of Corporations requirements under Title 36.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    isCitizenBidder: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a bidder entity to the next market-entry phase, enforcing statutory gates from the compliance governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProcurementStatute = defineCreateObjectAction({
  objectType: objProcurementStatute,
  apiName: "verify-procurement-statute",
  displayName: "Verify Procurement Statute",
  description: "Re-verifies a statutory provision against its primary text source (fsmlaw.org or DOFA) and updates the lastVerified timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    codeTitle: reqStr(),
    chapterNumber: reqInt(),
    sectionRange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateBidPreferenceEligibility = defineCreateObjectAction({
  objectType: objBidderEntity,
  apiName: "evaluate-bid-preference-eligibility",
  displayName: "Evaluate Bid-Preference Eligibility",
  description: "Evaluates whether a bidder entity qualifies for citizen-bidder bid-price-reduction preference under the Foreign Investment Act of 1997.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    isCitizenBidder: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogStatuteGate = defineCreateObjectAction({
  objectType: objStatuteCatalogEntry,
  apiName: "catalog-statute-gate",
  displayName: "Catalog Statute Gate",
  description: "Creates or updates a statute catalog entry linking a statutory provision to a specific compliance gate or phase transition rule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogKey: reqStr(),
    gateType: reqStr(),
    appliesToPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
