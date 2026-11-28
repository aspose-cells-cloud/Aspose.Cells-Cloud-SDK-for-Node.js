// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataColumnFillValue from './data_column_fill_value.js';
import type DataFillValue from './data_fill_value.js';
import type Range from './range.js';

/**
 * DataFill
 *
 * Represents data filling.
 */
export interface DataFillInit {
  /** Represents range of data filling. */
  ranges?: Array<Range>;
  /** Represents that the data column is populated with the default value. */
  dataFillDefaultValue?: DataFillValue;
  /** Represents that the data column is populated with the specified value. */
  dataColumnFillValueList?: Array<DataColumnFillValue>;
}

export default class DataFill extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    ranges: 'Ranges',
    dataFillDefaultValue: 'DataFillDefaultValue',
    dataColumnFillValueList: 'DataColumnFillValueList',
  };
  declare ranges?: Array<Range>;
  declare dataFillDefaultValue?: DataFillValue;
  declare dataColumnFillValueList?: Array<DataColumnFillValue>;

  constructor(init: DataFillInit = {}) {
    super();
    this.ranges = init.ranges;
    this.dataFillDefaultValue = init.dataFillDefaultValue;
    this.dataColumnFillValueList = init.dataColumnFillValueList;
  }
}
