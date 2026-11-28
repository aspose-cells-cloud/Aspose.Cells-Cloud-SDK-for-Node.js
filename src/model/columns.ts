// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Columns
 *
 * Columns
 */
export interface ColumnsInit extends LinkElementInit {
  /** The max column index. */
  maxColumn?: number;
  /** Column count. */
  columnsCount?: number;
  /** Columns list. */
  columnsList?: Array<LinkElement>;
}

export default class Columns extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    maxColumn: 'MaxColumn',
    columnsCount: 'ColumnsCount',
    columnsList: 'ColumnsList',
  };
  declare maxColumn?: number;
  declare columnsCount?: number;
  declare columnsList?: Array<LinkElement>;

  constructor(init: ColumnsInit = {}) {
    super(init);
    this.maxColumn = init.maxColumn;
    this.columnsCount = init.columnsCount;
    this.columnsList = init.columnsList;
  }
}
