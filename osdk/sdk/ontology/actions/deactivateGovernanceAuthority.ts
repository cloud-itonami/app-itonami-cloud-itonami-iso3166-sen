import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateGovernanceAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityName: {
      displayName: 'AuthorityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityType: {
      displayName: 'AuthorityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contactEmail: {
      displayName: 'ContactEmail';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a governance authority as inactive, preventing new phase assignments.
   */
  export interface Params {
    readonly authorityName: ActionParam.PrimitiveType<'string'>;

    readonly authorityType: ActionParam.PrimitiveType<'string'>;

    readonly contactEmail?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a governance authority as inactive, preventing new phase assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateGovernanceAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateGovernanceAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a governance authority as inactive, preventing new phase assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorityName
 * @param {ActionParam.PrimitiveType<"string">} authorityType
 * @param {ActionParam.PrimitiveType<"string">} [contactEmail]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateGovernanceAuthority extends ActionDefinition<deactivateGovernanceAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateGovernanceAuthority';
    description: 'Mark a governance authority as inactive, preventing new phase assignments.';
    displayName: 'Deactivate Governance Authority';
    modifiedEntities: {
      GovernanceAuthority: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateGovernanceAuthority.ParamsDefinition;
    rid: 'ri.action.deactivate-governance-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-governance-authority';

    signatures: deactivateGovernanceAuthority.Signatures;
  };
  apiName: 'deactivateGovernanceAuthority';
  type: 'action';
  unsanitizedApiName: 'deactivate-governance-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateGovernanceAuthority: deactivateGovernanceAuthority = {
  apiName: 'deactivateGovernanceAuthority',
  type: 'action',
  unsanitizedApiName: 'deactivate-governance-authority',
  osdkMetadata: $osdkMetadata,
};
