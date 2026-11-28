// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';

/**
 * Import2DimensionDoubleArrayOption
 *
 * I can help summarize features, please provide the details you'd like me to summarize.
 */
export interface Import2DimensionDoubleArrayOptionInit extends ImportOptionInit {
  /** The class has a property named "FirstRow" of type integer with get and set accessors. */
  firstRow?: number;
  firstColumn?: number;
  data?: Array<number>;
}

export default class Import2DimensionDoubleArrayOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    firstRow: 'FirstRow',
    firstColumn: 'FirstColumn',
    data: 'Data',
  };
  declare firstRow?: number;
  declare firstColumn?: number;
  declare data?: Array<number>;

  constructor(init: Import2DimensionDoubleArrayOptionInit = {}) {
    super(init);
    this.firstRow = init.firstRow;
    this.firstColumn = init.firstColumn;
    this.data = init.data;
  }
}
