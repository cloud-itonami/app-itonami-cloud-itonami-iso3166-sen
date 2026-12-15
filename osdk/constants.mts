export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-sen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.senmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Sen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Senegal Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Senegal's public-sector market-entry, procurement compliance, and regional-culture catalog governance under ISO 3166 SEN." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sen-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CountryProfile": "entityId",
  "MarketEntryRegulation": "entityId",
  "CompliancePhase": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryEntity": "entityId",
  "GovernanceAuthority": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-country-profile": {
    "objectType": "CountryProfile",
    "primaryKey": "entityId"
  },
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "catalog-culture-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "deactivate-governance-authority": {
    "objectType": "GovernanceAuthority",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
