import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyProcurementStatute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chapterNumber: {
      displayName: 'ChapterNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    codeTitle: {
      displayName: 'CodeTitle';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operativeThreshold: {
      displayName: 'OperativeThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sectionRange: {
      displayName: 'SectionRange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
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
   * Re-verifies a statutory provision against its primary text source (fsmlaw.org or DOFA) and updates the lastVerified timestamp.
   */
  export interface Params {
    readonly chapterNumber: ActionParam.PrimitiveType<'integer'>;

    readonly codeTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operativeThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly sectionRange: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verifies a statutory provision against its primary text source (fsmlaw.org or DOFA) and updates the lastVerified timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyProcurementStatute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyProcurementStatute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verifies a statutory provision against its primary text source (fsmlaw.org or DOFA) and updates the lastVerified timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} chapterNumber
 * @param {ActionParam.PrimitiveType<"string">} codeTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"double">} [operativeThreshold]
 * @param {ActionParam.PrimitiveType<"string">} sectionRange
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyProcurementStatute extends ActionDefinition<verifyProcurementStatute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyProcurementStatute';
    description: 'Re-verifies a statutory provision against its primary text source (fsmlaw.org or DOFA) and updates the lastVerified timestamp.';
    displayName: 'Verify Procurement Statute';
    modifiedEntities: {
      ProcurementStatute: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyProcurementStatute.ParamsDefinition;
    rid: 'ri.action.verify-procurement-statute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-procurement-statute';

    signatures: verifyProcurementStatute.Signatures;
  };
  apiName: 'verifyProcurementStatute';
  type: 'action';
  unsanitizedApiName: 'verify-procurement-statute';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyProcurementStatute: verifyProcurementStatute = {
  apiName: 'verifyProcurementStatute',
  type: 'action',
  unsanitizedApiName: 'verify-procurement-statute',
  osdkMetadata: $osdkMetadata,
};
