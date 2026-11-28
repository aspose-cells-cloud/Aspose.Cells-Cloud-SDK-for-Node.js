// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';

/**
 * ImportPictureOption
 *
 * Class summary: The features of the topic were explored, discussing its components, patterns, and significance.
 */
export interface ImportPictureOptionInit extends ImportOptionInit {
  /** A property "UpperLeftRow" of type integer with a public getter and setter is defined. */
  upperLeftRow?: number;
  upperLeftColumn?: number;
  lowerRightRow?: number;
  lowerRightColumn?: number;
  filename?: string;
  /** base64 */
  data?: string;
}

export default class ImportPictureOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    upperLeftRow: 'UpperLeftRow',
    upperLeftColumn: 'UpperLeftColumn',
    lowerRightRow: 'LowerRightRow',
    lowerRightColumn: 'LowerRightColumn',
    filename: 'Filename',
    data: 'Data',
  };
  declare upperLeftRow?: number;
  declare upperLeftColumn?: number;
  declare lowerRightRow?: number;
  declare lowerRightColumn?: number;
  declare filename?: string;
  declare data?: string;

  constructor(init: ImportPictureOptionInit = {}) {
    super(init);
    this.upperLeftRow = init.upperLeftRow;
    this.upperLeftColumn = init.upperLeftColumn;
    this.lowerRightRow = init.lowerRightRow;
    this.lowerRightColumn = init.lowerRightColumn;
    this.filename = init.filename;
    this.data = init.data;
  }
}
