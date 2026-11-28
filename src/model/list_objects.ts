// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * ListObjects
 *
 * Represents a collection of objects in the worksheet.
 */
export interface ListObjectsInit extends LinkElementInit {
  /** A property named ListObjectList that is a list of LinkElement objects. */
  listObjectList?: Array<LinkElement>;
}

export default class ListObjects extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    listObjectList: 'ListObjectList',
  };
  declare listObjectList?: Array<LinkElement>;

  constructor(init: ListObjectsInit = {}) {
    super(init);
    this.listObjectList = init.listObjectList;
  }
}
