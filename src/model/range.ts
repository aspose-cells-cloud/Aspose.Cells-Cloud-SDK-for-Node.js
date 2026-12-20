// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Range
 *
 * Encapsulates the object that represents a range of cells within a spreadsheet.
 */
export interface RangeInit {
  columnCount?: number;
  columnWidth?: number;
  firstColumn?: number;
  firstRow?: number;
  name?: string;
  refersTo?: string;
  rowCount?: number;
  rowHeight?: number;
  worksheet?: string;
}

export default class Range extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    columnCount: 'ColumnCount',
    columnWidth: 'ColumnWidth',
    firstColumn: 'FirstColumn',
    firstRow: 'FirstRow',
    name: 'Name',
    refersTo: 'RefersTo',
    rowCount: 'RowCount',
    rowHeight: 'RowHeight',
    worksheet: 'Worksheet',
  };
  declare columnCount?: number;
  declare columnWidth?: number;
  declare firstColumn?: number;
  declare firstRow?: number;
  declare name?: string;
  declare refersTo?: string;
  declare rowCount?: number;
  declare rowHeight?: number;
  declare worksheet?: string;

  constructor(init: RangeInit = {}) {
    super();
    this.columnCount = init.columnCount;
    this.columnWidth = init.columnWidth;
    this.firstColumn = init.firstColumn;
    this.firstRow = init.firstRow;
    this.name = init.name;
    this.refersTo = init.refersTo;
    this.rowCount = init.rowCount;
    this.rowHeight = init.rowHeight;
    this.worksheet = init.worksheet;
  }
}
