// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CustomParserConfig
 *
 * I'm happy to help! Please provide me with the features you would like me to summarize for the class.
 */
export interface CustomParserConfigInit {
  /** Point Column */
  columnIndex?: number;
  /** data parser method. ToDateTime ToString */
  parseMethod?: string;
  /** A property that allows storing and retrieving custom styling information for an object. */
  customStyle?: string;
}

export default class CustomParserConfig extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    columnIndex: 'ColumnIndex',
    parseMethod: 'ParseMethod',
    customStyle: 'CustomStyle',
  };
  declare columnIndex?: number;
  declare parseMethod?: string;
  declare customStyle?: string;

  constructor(init: CustomParserConfigInit = {}) {
    super();
    this.columnIndex = init.columnIndex;
    this.parseMethod = init.parseMethod;
    this.customStyle = init.customStyle;
  }
}
