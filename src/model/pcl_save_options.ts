// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * PclSaveOptions
 *
 * Represents the options of saving a PCL (Printer Command Language) file.
 */
export interface PclSaveOptionsInit extends SaveOptionsInit {
  fontFullName?: string;
  fontPclName?: string;
}

export default class PclSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fontFullName: 'fontFullName',
    fontPclName: 'fontPclName',
  };
  declare fontFullName?: string;
  declare fontPclName?: string;

  constructor(init: PclSaveOptionsInit = {}) {
    super(init);
    this.fontFullName = init.fontFullName;
    this.fontPclName = init.fontPclName;
  }
}
