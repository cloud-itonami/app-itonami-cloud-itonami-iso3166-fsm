import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogStatuteGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliesToPhase: {
      displayName: 'AppliesToPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    catalogKey: {
      displayName: 'CatalogKey';
      multiplicity: false;
      nullable: false;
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
    gateType: {
      displayName: 'GateType';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates or updates a statute catalog entry linking a statutory provision to a specific compliance gate or phase transition rule.
   */
  export interface Params {
    readonly appliesToPhase: ActionParam.PrimitiveType<'string'>;

    readonly catalogKey: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a statute catalog entry linking a statutory provision to a specific compliance gate or phase transition rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogStatuteGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogStatuteGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a statute catalog entry linking a statutory provision to a specific compliance gate or phase transition rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appliesToPhase
 * @param {ActionParam.PrimitiveType<"string">} catalogKey
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogStatuteGate extends ActionDefinition<catalogStatuteGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogStatuteGate';
    description: 'Creates or updates a statute catalog entry linking a statutory provision to a specific compliance gate or phase transition rule.';
    displayName: 'Catalog Statute Gate';
    modifiedEntities: {
      StatuteCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogStatuteGate.ParamsDefinition;
    rid: 'ri.action.catalog-statute-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-statute-gate';

    signatures: catalogStatuteGate.Signatures;
  };
  apiName: 'catalogStatuteGate';
  type: 'action';
  unsanitizedApiName: 'catalog-statute-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogStatuteGate: catalogStatuteGate = {
  apiName: 'catalogStatuteGate',
  type: 'action',
  unsanitizedApiName: 'catalog-statute-gate',
  osdkMetadata: $osdkMetadata,
};
