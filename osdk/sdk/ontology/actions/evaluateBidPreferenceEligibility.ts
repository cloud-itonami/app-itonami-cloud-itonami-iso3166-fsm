import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateBidPreferenceEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidPriceReductionEligible: {
      displayName: 'BidPriceReductionEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    isCitizenBidder: {
      displayName: 'IsCitizenBidder';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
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
   * Evaluates whether a bidder entity qualifies for citizen-bidder bid-price-reduction preference under the Foreign Investment Act of 1997.
   */
  export interface Params {
    readonly bidPriceReductionEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCitizenBidder: ActionParam.PrimitiveType<'boolean'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether a bidder entity qualifies for citizen-bidder bid-price-reduction preference under the Foreign Investment Act of 1997.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateBidPreferenceEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateBidPreferenceEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether a bidder entity qualifies for citizen-bidder bid-price-reduction preference under the Foreign Investment Act of 1997.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [bidPriceReductionEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCitizenBidder
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateBidPreferenceEligibility extends ActionDefinition<evaluateBidPreferenceEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateBidPreferenceEligibility';
    description: 'Evaluates whether a bidder entity qualifies for citizen-bidder bid-price-reduction preference under the Foreign Investment Act of 1997.';
    displayName: 'Evaluate Bid-Preference Eligibility';
    modifiedEntities: {
      BidderEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateBidPreferenceEligibility.ParamsDefinition;
    rid: 'ri.action.evaluate-bid-preference-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-bid-preference-eligibility';

    signatures: evaluateBidPreferenceEligibility.Signatures;
  };
  apiName: 'evaluateBidPreferenceEligibility';
  type: 'action';
  unsanitizedApiName: 'evaluate-bid-preference-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateBidPreferenceEligibility: evaluateBidPreferenceEligibility = {
  apiName: 'evaluateBidPreferenceEligibility',
  type: 'action',
  unsanitizedApiName: 'evaluate-bid-preference-eligibility',
  osdkMetadata: $osdkMetadata,
};
