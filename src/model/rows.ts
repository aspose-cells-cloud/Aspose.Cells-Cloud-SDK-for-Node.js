// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Rows
 *
 * Collects the objects that represent the individual rows in a worksheet.
 */
export interface RowsInit extends LinkElementInit {
  /** This property allows access to set and retrieve the maximum row value in the class. */
  maxRow?: number;
  rowsCount?: number;
  rowsList?: Array<LinkElement>;
}

export default class Rows extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    maxRow: 'MaxRow',
    rowsCount: 'RowsCount',
    rowsList: 'RowsList',
  };
  declare maxRow?: number;
  declare rowsCount?: number;
  declare rowsList?: Array<LinkElement>;

  constructor(init: RowsInit = {}) {
    super(init);
    this.maxRow = init.maxRow;
    this.rowsCount = init.rowsCount;
    this.rowsList = init.rowsList;
  }
}
