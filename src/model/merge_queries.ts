// Generated from aspose.cells.cloud.specification.json - do not edit.
import AppliedOperate, { AppliedOperateInit } from './applied_operate.js';

/**
 * MergeQueries
 *
 * Represents merge quesies.
 */
export interface MergeQueriesInit extends AppliedOperateInit {
  /** Indicates the name of the data query , it is matched in the data query set. */
  dataQueryNameA?: string;
  /** Represents index field of DataA. */
  dataAIndexField?: string;
  /** Indicates the name of the data query , it is matched in the data query set. */
  dataQueryNameB?: string;
  /** Represents index field of DataB. */
  dataBIndexField?: string;
  /** Represents ethods of data consolidation. */
  joinType?: string;
}

export default class MergeQueries extends AppliedOperate {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataQueryNameA: 'DataQueryNameA',
    dataAIndexField: 'DataAIndexField',
    dataQueryNameB: 'DataQueryNameB',
    dataBIndexField: 'DataBIndexField',
    joinType: 'JoinType',
  };
  declare dataQueryNameA?: string;
  declare dataAIndexField?: string;
  declare dataQueryNameB?: string;
  declare dataBIndexField?: string;
  declare joinType?: string;

  constructor(init: MergeQueriesInit = {}) {
    super(init);
    this.dataQueryNameA = init.dataQueryNameA;
    this.dataAIndexField = init.dataAIndexField;
    this.dataQueryNameB = init.dataQueryNameB;
    this.dataBIndexField = init.dataBIndexField;
    this.joinType = init.joinType;
    if (this.appliedOperateType === undefined || this.appliedOperateType === null || this.appliedOperateType === '') {
      this.appliedOperateType = 'MergeQueries';
    }
  }
}
