// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ImportPosition
 *
 * I can help with that. Just provide me with the features you'd like me to summarize.
 */
export interface ImportPositionInit {
  /** "Property SheetName of type string with a public get and set accessor." */
  sheetName?: string;
  rowIndex?: number;
  columnIndex?: number;
}

export default class ImportPosition extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sheetName: 'SheetName',
    rowIndex: 'RowIndex',
    columnIndex: 'ColumnIndex',
  };
  declare sheetName?: string;
  declare rowIndex?: number;
  declare columnIndex?: number;

  constructor(init: ImportPositionInit = {}) {
    super();
    this.sheetName = init.sheetName;
    this.rowIndex = init.rowIndex;
    this.columnIndex = init.columnIndex;
  }
}
