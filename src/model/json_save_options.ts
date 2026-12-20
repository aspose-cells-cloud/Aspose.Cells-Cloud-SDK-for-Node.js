// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';
import type CellArea from './cell_area.js';

/**
 * JsonSaveOptions
 *
 * Represents options of saving .json file.
 */
export interface JsonSaveOptionsInit extends SaveOptionsInit {
  exportArea?: CellArea;
  hasHeaderRow?: boolean;
  exportAsString?: boolean;
  indent?: string;
}

export default class JsonSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exportArea: 'ExportArea',
    hasHeaderRow: 'HasHeaderRow',
    exportAsString: 'ExportAsString',
    indent: 'Indent',
  };
  declare exportArea?: CellArea;
  declare hasHeaderRow?: boolean;
  declare exportAsString?: boolean;
  declare indent?: string;

  constructor(init: JsonSaveOptionsInit = {}) {
    super(init);
    this.exportArea = init.exportArea;
    this.hasHeaderRow = init.hasHeaderRow;
    this.exportAsString = init.exportAsString;
    this.indent = init.indent;
  }
}
