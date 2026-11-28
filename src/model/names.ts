// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Names
 *
 * Represents a collection of all the objects in the spreadsheet.
 */
export interface NamesInit extends LinkElementInit {
  /** This class property is tagged as an XML element named "count" and stores an integer value. */
  count?: number;
  nameList?: Array<LinkElement>;
}

export default class Names extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    count: 'Count',
    nameList: 'NameList',
  };
  declare count?: number;
  declare nameList?: Array<LinkElement>;

  constructor(init: NamesInit = {}) {
    super(init);
    this.count = init.count;
    this.nameList = init.nameList;
  }
}
