// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Worksheets
 *
 * Encapsulates a collection of objects.
 */
export interface WorksheetsInit extends LinkElementInit {
  /** A property named "WorksheetList" that contains a list of elements with the XML element name "worksheet". */
  worksheetList?: Array<LinkElement>;
}

export default class Worksheets extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheetList: 'WorksheetList',
  };
  declare worksheetList?: Array<LinkElement>;

  constructor(init: WorksheetsInit = {}) {
    super(init);
    this.worksheetList = init.worksheetList;
  }
}
