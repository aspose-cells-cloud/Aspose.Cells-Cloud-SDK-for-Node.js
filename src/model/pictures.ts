// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Pictures
 *
 * Encapsulates a collection of objects.
 */
export interface PicturesInit extends LinkElementInit {
  /** Property Summary: Contains a list of elements with the XML element name "picture." */
  pictureList?: Array<LinkElement>;
}

export default class Pictures extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pictureList: 'PictureList',
  };
  declare pictureList?: Array<LinkElement>;

  constructor(init: PicturesInit = {}) {
    super(init);
    this.pictureList = init.pictureList;
  }
}
