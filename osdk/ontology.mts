import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCountryProfile = defineObject({
  apiName: "CountryProfile",
  displayName: "Country Profile",
  pluralDisplayName: "Country Profiles",
  description: "Top-level ISO 3166 country record for Senegal (SEN), anchoring all compliance and culture artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    iso3Name: str(),
    iso3NativeName: str(),
    continent: str(),
    currencyCode: str(),
    populationEstimate: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegulation = defineObject({
  apiName: "MarketEntryRegulation",
  displayName: "Market-Entry Regulation",
  pluralDisplayName: "Market-Entry Regulations",
  description: "A specific regulatory instrument governing market entry or procurement within Senegal's public sector.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    regulationTitle: str(),
    regulationType: str(),
    effectiveDate: ts(),
    status: str(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow for a business entity seeking public-sector access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single cataloged item of national or regional culture for Senegal, sourced from verified references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryCategory: str(),
    entryName: str(),
    entryNameLocal: str(),
    summaryText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A business entity (SME or otherwise) pursuing market entry into Senegal's public-sector procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationNumber: str(),
    entityType: str(),
    countryOfOrigin: str(),
    currentPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuthority = defineObject({
  apiName: "GovernanceAuthority",
  displayName: "Governance Authority",
  pluralDisplayName: "Governance Authoritys",
  description: "A public-sector authority responsible for overseeing market-entry compliance or culture catalog governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityName: str(),
    authorityType: str(),
    jurisdictionScope: str(),
    contactEmail: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCountryHasRegulation = defineLink({
  apiName: "countryHasRegulation",
  one: {
    object: objCountryProfile,
    metadata: {
      apiName: "regulations",
      displayName: "regulations",
      pluralDisplayName: "regulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegulation,
    metadata: {
      apiName: "country",
      displayName: "country",
      pluralDisplayName: "country",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationGovernsPhase = defineLink({
  apiName: "regulationGovernsPhase",
  one: {
    object: objMarketEntryRegulation,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "regulation",
      displayName: "regulation",
      pluralDisplayName: "regulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityInPhase = defineLink({
  apiName: "entityInPhase",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "currentPhaseRecord",
      displayName: "currentPhaseRecord",
      pluralDisplayName: "currentPhaseRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "entitiesInPhase",
      displayName: "entitiesInPhase",
      pluralDisplayName: "entitiesInPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorityOverseesPhase = defineLink({
  apiName: "authorityOverseesPhase",
  one: {
    object: objGovernanceAuthority,
    metadata: {
      apiName: "overseenPhases",
      displayName: "overseenPhases",
      pluralDisplayName: "overseenPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "overseeingAuthority",
      displayName: "overseeingAuthority",
      pluralDisplayName: "overseeingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryHasCultureEntry = defineLink({
  apiName: "countryHasCultureEntry",
  one: {
    object: objCountryProfile,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "country",
      displayName: "country",
      pluralDisplayName: "country",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCountryProfile = defineCreateObjectAction({
  objectType: objCountryProfile,
  apiName: "verify-country-profile",
  displayName: "Verify Country Profile",
  description: "Re-verify the country profile against authoritative ISO 3166 and UN data sources, updating lastVerifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    iso3Name: reqStr(),
    iso3NativeName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Create a new market-entry entity record and assign it to the initial compliance phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    entityType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Move a market-entry entity to the next compliance phase after successful completion of the current one.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    entityType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogCultureEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "catalog-culture-entry",
  displayName: "Catalog Culture Entry",
  description: "Add a new culture catalog entry with mandatory source URL and retrievedAt provenance fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryCategory: reqStr(),
    entryName: reqStr(),
    entryNameLocal: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateGovernanceAuthority = defineCreateObjectAction({
  objectType: objGovernanceAuthority,
  apiName: "deactivate-governance-authority",
  displayName: "Deactivate Governance Authority",
  description: "Mark a governance authority as inactive, preventing new phase assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityName: reqStr(),
    authorityType: reqStr(),
    jurisdictionScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
