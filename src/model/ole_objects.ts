// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * OleObjects
 *
 * Represents embedded OLE objects.
 */
export interface OleObjectsInit extends LinkElementInit {
  /** Property Summary: Contains a list of elements identified as "oleobject" within XML data. */
  oleObjectList?: Array<LinkElement>;
}

export default class OleObjects extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    oleObjectList: 'OleObjectList',
  };
  declare oleObjectList?: Array<LinkElement>;

  constructor(init: OleObjectsInit = {}) {
    super(init);
    this.oleObjectList = init.oleObjectList;
  }
}
