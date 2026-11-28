// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';

/**
 * ImportStringArrayOption
 *
 * I'm happy to help! Could you please provide me with the features you would like me to summarize for the class?
 */
export interface ImportStringArrayOptionInit extends ImportOptionInit {
  /** A property named "FirstRow" of type integer with both a getter and a setter is defined in the class. */
  firstRow?: number;
  firstColumn?: number;
  isVertical?: boolean;
  data?: Array<string>;
}

export default class ImportStringArrayOption extends ImportOption {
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
  declare data?: Array<string>;

  constructor(init: ImportStringArrayOptionInit = {}) {
    super(init);
    this.firstRow = init.firstRow;
    this.firstColumn = init.firstColumn;
    this.isVertical = init.isVertical;
    this.data = init.data;
  }
}
