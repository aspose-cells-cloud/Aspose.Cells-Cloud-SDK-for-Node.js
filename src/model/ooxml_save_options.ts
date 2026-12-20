// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * OoxmlSaveOptions
 *
 * Represents options of saving ooxml file.
 */
export interface OoxmlSaveOptionsInit extends SaveOptionsInit {
  exportCellName?: boolean;
  updateZoom?: boolean;
  enableZip64?: boolean;
  embedOoxmlAsOleObject?: boolean;
  compressionType?: string;
}

export default class OoxmlSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exportCellName: 'ExportCellName',
    updateZoom: 'UpdateZoom',
    enableZip64: 'EnableZip64',
    embedOoxmlAsOleObject: 'EmbedOoxmlAsOleObject',
    compressionType: 'CompressionType',
  };
  declare exportCellName?: boolean;
  declare updateZoom?: boolean;
  declare enableZip64?: boolean;
  declare embedOoxmlAsOleObject?: boolean;
  declare compressionType?: string;

  constructor(init: OoxmlSaveOptionsInit = {}) {
    super(init);
    this.exportCellName = init.exportCellName;
    this.updateZoom = init.updateZoom;
    this.enableZip64 = init.enableZip64;
    this.embedOoxmlAsOleObject = init.embedOoxmlAsOleObject;
    this.compressionType = init.compressionType;
  }
}
