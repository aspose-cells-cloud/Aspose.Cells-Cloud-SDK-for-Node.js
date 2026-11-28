// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Cells
 *
 * Encapsulates a collection of cell relevant objects, such as Aspose.Cells.Cell, Aspose.Cells.Row, ...etc.
 */
export interface CellsInit extends LinkElementInit {
  /** Maximum row index of cell which contains data or style. */
  maxRow?: number;
  /** Maximum column index of those cells that have been instantiated in the collection(does not include the column where style is defined for the whole column but no cell has been instantiated in it). */
  maxColumn?: number;
  /** The class has a public property "CellCount" of type integer that can be read and modified. */
  cellCount?: number;
  /** Gets the collection of objects that represents the individual rows in this worksheet. */
  rows?: LinkElement;
  /** Gets the collection of objects that represents the individual columns in this worksheet. */
  columns?: LinkElement;
  cellList?: Array<LinkElement>;
}

export default class Cells extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    maxRow: 'MaxRow',
    maxColumn: 'MaxColumn',
    cellCount: 'CellCount',
    rows: 'Rows',
    columns: 'Columns',
    cellList: 'CellList',
  };
  declare maxRow?: number;
  declare maxColumn?: number;
  declare cellCount?: number;
  declare rows?: LinkElement;
  declare columns?: LinkElement;
  declare cellList?: Array<LinkElement>;

  constructor(init: CellsInit = {}) {
    super(init);
    this.maxRow = init.maxRow;
    this.maxColumn = init.maxColumn;
    this.cellCount = init.cellCount;
    this.rows = init.rows;
    this.columns = init.columns;
    this.cellList = init.cellList;
  }
}
