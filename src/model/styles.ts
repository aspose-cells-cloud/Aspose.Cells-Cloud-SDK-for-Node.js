// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Style from './style.js';

/**
 * Styles
 *
 * Represents data style collection.
 */
export interface StylesInit extends LinkElementInit {
  /** This property contains a list of elements with the tag "style". */
  styleList?: Array<Style>;
}

export default class Styles extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    styleList: 'StyleList',
  };
  declare styleList?: Array<Style>;

  constructor(init: StylesInit = {}) {
    super(init);
    this.styleList = init.styleList;
  }
}
