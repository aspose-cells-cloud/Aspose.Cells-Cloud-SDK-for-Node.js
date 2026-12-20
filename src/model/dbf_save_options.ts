// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * DbfSaveOptions
 *
 * Represents the options of saving dbf file.
 */
export interface DbfSaveOptionsInit extends SaveOptionsInit {
  exportAsString?: boolean;
}

export default class DbfSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exportAsString: 'ExportAsString',
  };
  declare exportAsString?: boolean;

  constructor(init: DbfSaveOptionsInit = {}) {
    super(init);
    this.exportAsString = init.exportAsString;
  }
}
