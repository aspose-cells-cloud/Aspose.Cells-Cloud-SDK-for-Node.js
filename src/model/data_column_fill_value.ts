// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataFillValue from './data_fill_value.js';

/**
 * DataColumnFillValue
 *
 * Represents that the data column is populated with the specified value.
 */
export interface DataColumnFillValueInit {
  /** Represents specified column index. */
  columnIndex?: number;
  /** Represents specified data fill value. */
  dataFillValue?: DataFillValue;
}

export default class DataColumnFillValue extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    columnIndex: 'ColumnIndex',
    dataFillValue: 'DataFillValue',
  };
  declare columnIndex?: number;
  declare dataFillValue?: DataFillValue;

  constructor(init: DataColumnFillValueInit = {}) {
    super();
    this.columnIndex = init.columnIndex;
    this.dataFillValue = init.dataFillValue;
  }
}
