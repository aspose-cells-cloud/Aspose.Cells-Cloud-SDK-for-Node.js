// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CreatePivotTableRequest
 *
 * Indicates create pivot table request
 */
export interface CreatePivotTableRequestInit {
  /** Pivot table name */
  name?: string;
  /** The data for the new PivotTable cache. */
  sourceData?: string;
  /** The cell in the upper-left corner of the PivotTable report's destination range. */
  destCellName?: string;
  /** Indicates whether using same data source when another existing pivot table has used this data source.If the property is true, it will save memory. */
  useSameSource?: boolean;
  /** Represents row fields in a PivotTable report. */
  pivotFieldRows?: Array<number>;
  /** Represents column fields in a PivotTable report. */
  pivotFieldColumns?: Array<number>;
  /** Represents data fields in a PivotTable report. */
  pivotFieldData?: Array<number>;
}

export default class CreatePivotTableRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    sourceData: 'SourceData',
    destCellName: 'DestCellName',
    useSameSource: 'UseSameSource',
    pivotFieldRows: 'PivotFieldRows',
    pivotFieldColumns: 'PivotFieldColumns',
    pivotFieldData: 'PivotFieldData',
  };
  declare name?: string;
  declare sourceData?: string;
  declare destCellName?: string;
  declare useSameSource?: boolean;
  declare pivotFieldRows?: Array<number>;
  declare pivotFieldColumns?: Array<number>;
  declare pivotFieldData?: Array<number>;

  constructor(init: CreatePivotTableRequestInit = {}) {
    super();
    this.name = init.name;
    this.sourceData = init.sourceData;
    this.destCellName = init.destCellName;
    this.useSameSource = init.useSameSource;
    this.pivotFieldRows = init.pivotFieldRows;
    this.pivotFieldColumns = init.pivotFieldColumns;
    this.pivotFieldData = init.pivotFieldData;
  }
}
