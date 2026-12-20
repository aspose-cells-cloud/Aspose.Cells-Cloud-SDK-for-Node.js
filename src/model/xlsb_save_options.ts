// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * XlsbSaveOptions
 *
 * Represents the options of saving .xlsb file.
 */
export interface XlsbSaveOptionsInit extends SaveOptionsInit {
  exportAllColumnIndexes?: boolean;
  compressionType?: string;
}

export default class XlsbSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exportAllColumnIndexes: 'ExportAllColumnIndexes',
    compressionType: 'CompressionType',
  };
  declare exportAllColumnIndexes?: boolean;
  declare compressionType?: string;

  constructor(init: XlsbSaveOptionsInit = {}) {
    super(init);
    this.exportAllColumnIndexes = init.exportAllColumnIndexes;
    this.compressionType = init.compressionType;
  }
}
