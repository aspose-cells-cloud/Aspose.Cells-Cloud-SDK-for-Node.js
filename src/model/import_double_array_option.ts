// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';

/**
 * ImportDoubleArrayOption
 *
 * Class summary: The features include grammar and spell check, word count, readability analysis, and style suggestions for improving writing.
 */
export interface ImportDoubleArrayOptionInit extends ImportOptionInit {
  /** This class has a public property named FirstRow of type integer with both get and set accessors. */
  firstRow?: number;
  firstColumn?: number;
  isVertical?: boolean;
  data?: Array<number>;
}

export default class ImportDoubleArrayOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    firstRow: 'FirstRow',
    firstColumn: 'FirstColumn',
    isVertical: 'IsVertical',
    data: 'Data',
  };
  declare firstRow?: number;
  declare firstColumn?: number;
  declare isVertical?: boolean;
  declare data?: Array<number>;

  constructor(init: ImportDoubleArrayOptionInit = {}) {
    super(init);
    this.firstRow = init.firstRow;
    this.firstColumn = init.firstColumn;
    this.isVertical = init.isVertical;
    this.data = init.data;
  }
}
