// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * SpreadsheetML2003SaveOptions
 *
 * Represents the options of saving .xml file.
 */
export interface SpreadsheetML2003SaveOptionsInit extends SaveOptionsInit {
  exportColumnIndexOfCell?: boolean;
  isIndentedFormatting?: boolean;
  limitAsXls?: boolean;
}

export default class SpreadsheetML2003SaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exportColumnIndexOfCell: 'ExportColumnIndexOfCell',
    isIndentedFormatting: 'IsIndentedFormatting',
    limitAsXls: 'LimitAsXls',
  };
  declare exportColumnIndexOfCell?: boolean;
  declare isIndentedFormatting?: boolean;
  declare limitAsXls?: boolean;

  constructor(init: SpreadsheetML2003SaveOptionsInit = {}) {
    super(init);
    this.exportColumnIndexOfCell = init.exportColumnIndexOfCell;
    this.isIndentedFormatting = init.isIndentedFormatting;
    this.limitAsXls = init.limitAsXls;
  }
}
