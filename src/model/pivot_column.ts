// Generated from aspose.cells.cloud.specification.json - do not edit.
import AppliedOperate, { AppliedOperateInit } from './applied_operate.js';

/**
 * PivotColumn
 *
 * Represents pivot column for data table.
 */
export interface PivotColumnInit extends AppliedOperateInit {
  /** Represents pivot column name. */
  pivotColumnName?: string;
  /** Represents column name that sets the column's value to the value of the pivot column. */
  valueColumnNames?: Array<string>;
}

export default class PivotColumn extends AppliedOperate {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotColumnName: 'PivotColumnName',
    valueColumnNames: 'ValueColumnNames',
  };
  declare pivotColumnName?: string;
  declare valueColumnNames?: Array<string>;

  constructor(init: PivotColumnInit = {}) {
    super(init);
    this.pivotColumnName = init.pivotColumnName;
    this.valueColumnNames = init.valueColumnNames;
    if (this.appliedOperateType === undefined || this.appliedOperateType === null || this.appliedOperateType === '') {
      this.appliedOperateType = 'PivotColumn';
    }
  }
}
