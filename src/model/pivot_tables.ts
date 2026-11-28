// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * PivotTables
 *
 * Represents the collection of all the PivotTable objects on the specified worksheet.
 */
export interface PivotTablesInit extends LinkElementInit {
  /** Xml property "PivotTableList" of the class contains a list of "LinkElement" objects with the element name "PivotTable". */
  pivotTableList?: Array<LinkElement>;
}

export default class PivotTables extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotTableList: 'PivotTableList',
  };
  declare pivotTableList?: Array<LinkElement>;

  constructor(init: PivotTablesInit = {}) {
    super(init);
    this.pivotTableList = init.pivotTableList;
  }
}
