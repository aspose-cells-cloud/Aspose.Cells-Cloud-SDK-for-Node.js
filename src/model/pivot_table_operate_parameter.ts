// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';

/**
 * PivotTableOperateParameter
 *
 * Represents pivot table operate parameter.
 */
export interface PivotTableOperateParameterInit extends OperateParameterInit {
  /** Represents source data of pivot table. */
  sourceData?: string;
  /** Represents start cell name of the pivot table. */
  destCellName?: string;
  /** Represents table name of pivot table. */
  tableName?: string;
  /** Represents whether the same source is used. */
  useSameSource?: boolean;
  /** Represents pivot table index. */
  pivotTableIndex?: number;
  /** Represents pivot row fields. */
  pivotFieldRows?: Array<number>;
  /** Represents pivot column fields. */
  pivotFieldColumns?: Array<number>;
  /** Represents pivot data field. */
  pivotFieldData?: Array<number>;
}

export default class PivotTableOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sourceData: 'SourceData',
    destCellName: 'DestCellName',
    tableName: 'TableName',
    useSameSource: 'UseSameSource',
    pivotTableIndex: 'PivotTableIndex',
    pivotFieldRows: 'PivotFieldRows',
    pivotFieldColumns: 'PivotFieldColumns',
    pivotFieldData: 'PivotFieldData',
  };
  declare sourceData?: string;
  declare destCellName?: string;
  declare tableName?: string;
  declare useSameSource?: boolean;
  declare pivotTableIndex?: number;
  declare pivotFieldRows?: Array<number>;
  declare pivotFieldColumns?: Array<number>;
  declare pivotFieldData?: Array<number>;

  constructor(init: PivotTableOperateParameterInit = {}) {
    super(init);
    this.sourceData = init.sourceData;
    this.destCellName = init.destCellName;
    this.tableName = init.tableName;
    this.useSameSource = init.useSameSource;
    this.pivotTableIndex = init.pivotTableIndex;
    this.pivotFieldRows = init.pivotFieldRows;
    this.pivotFieldColumns = init.pivotFieldColumns;
    this.pivotFieldData = init.pivotFieldData;
  }
}
