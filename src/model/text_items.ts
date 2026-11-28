// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type TextItem from './text_item.js';

/**
 * TextItems
 *
 * Represents text item collection.
 */
export interface TextItemsInit extends LinkElementInit {
  /** Represents text item collection */
  textItemList?: Array<TextItem>;
}

export default class TextItems extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    textItemList: 'TextItemList',
  };
  declare textItemList?: Array<TextItem>;

  constructor(init: TextItemsInit = {}) {
    super(init);
    this.textItemList = init.textItemList;
  }
}
