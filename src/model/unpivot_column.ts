// Generated from aspose.cells.cloud.specification.json - do not edit.
import AppliedOperate, { AppliedOperateInit } from './applied_operate.js';

/**
 * UnpivotColumn
 *
 * Unpivot column.
 */
export interface UnpivotColumnInit extends AppliedOperateInit {
  /** Indicates unpivot column names. */
  unpivotColumnNames?: Array<string>;
  /** Indicates the column is used to store the name of unpivot columns. */
  columnMapName?: string;
  /** Indicates the column is used to store the value of unpivot columns. */
  valueMapName?: string;
}

export default class UnpivotColumn extends AppliedOperate {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    unpivotColumnNames: 'UnpivotColumnNames',
    columnMapName: 'ColumnMapName',
    valueMapName: 'ValueMapName',
  };
  declare unpivotColumnNames?: Array<string>;
  declare columnMapName?: string;
  declare valueMapName?: string;

  constructor(init: UnpivotColumnInit = {}) {
    super(init);
    this.unpivotColumnNames = init.unpivotColumnNames;
    this.columnMapName = init.columnMapName;
    this.valueMapName = init.valueMapName;
    if (this.appliedOperateType === undefined || this.appliedOperateType === null || this.appliedOperateType === '') {
      this.appliedOperateType = 'UnpivotColumn';
    }
  }
}
