// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';

/**
 * Import2DimensionStringArrayOption
 *
 * I'm eager to assist you! Please provide me with the features you would like me to summarize into one sentence for your class summary.
 */
export interface Import2DimensionStringArrayOptionInit extends ImportOptionInit {
  /** This class has a property called FirstRow of type integer with a public getter and setter. */
  firstRow?: number;
  firstColumn?: number;
  data?: Array<string>;
}

export default class Import2DimensionStringArrayOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    firstRow: 'FirstRow',
    firstColumn: 'FirstColumn',
    data: 'Data',
  };
  declare firstRow?: number;
  declare firstColumn?: number;
  declare data?: Array<string>;

  constructor(init: Import2DimensionStringArrayOptionInit = {}) {
    super(init);
    this.firstRow = init.firstRow;
    this.firstColumn = init.firstColumn;
    this.data = init.data;
  }
}
