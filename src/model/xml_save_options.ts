// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';
import type CellArea from './cell_area.js';

/**
 * XmlSaveOptions
 *
 * Represents the options of saving an XML file.
 */
export interface XmlSaveOptionsInit extends SaveOptionsInit {
  sheetIndexes?: Array<number>;
  exportArea?: CellArea;
  hasHeaderRow?: boolean;
  xmlMapName?: string;
  sheetNameAsElementName?: boolean;
  dataAsAttribute?: boolean;
}

export default class XmlSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sheetIndexes: 'SheetIndexes',
    exportArea: 'ExportArea',
    hasHeaderRow: 'HasHeaderRow',
    xmlMapName: 'XmlMapName',
    sheetNameAsElementName: 'SheetNameAsElementName',
    dataAsAttribute: 'DataAsAttribute',
  };
  declare sheetIndexes?: Array<number>;
  declare exportArea?: CellArea;
  declare hasHeaderRow?: boolean;
  declare xmlMapName?: string;
  declare sheetNameAsElementName?: boolean;
  declare dataAsAttribute?: boolean;

  constructor(init: XmlSaveOptionsInit = {}) {
    super(init);
    this.sheetIndexes = init.sheetIndexes;
    this.exportArea = init.exportArea;
    this.hasHeaderRow = init.hasHeaderRow;
    this.xmlMapName = init.xmlMapName;
    this.sheetNameAsElementName = init.sheetNameAsElementName;
    this.dataAsAttribute = init.dataAsAttribute;
  }
}
