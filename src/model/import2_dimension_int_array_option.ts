// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';

/**
 * Import2DimensionIntArrayOption
 *
 * I'm here to help! Please provide the features you'd like me to summarize.
 */
export interface Import2DimensionIntArrayOptionInit extends ImportOptionInit {
  /** This property allows getting and setting the value of the first row in a class. */
  firstRow?: number;
  firstColumn?: number;
  data?: Array<number>;
}

export default class Import2DimensionIntArrayOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    firstRow: 'FirstRow',
    firstColumn: 'FirstColumn',
    data: 'Data',
  };
  declare firstRow?: number;
  declare firstColumn?: number;
  declare data?: Array<number>;

  constructor(init: Import2DimensionIntArrayOptionInit = {}) {
    super(init);
    this.firstRow = init.firstRow;
    this.firstColumn = init.firstColumn;
    this.data = init.data;
  }
}
