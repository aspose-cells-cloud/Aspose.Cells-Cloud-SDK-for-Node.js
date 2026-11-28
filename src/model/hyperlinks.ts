// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Hyperlinks
 *
 * Encapsulates a collection of objects.
 */
export interface HyperlinksInit extends LinkElementInit {
  /** Property Summary: An integer property named Count with an XML element name "count." */
  count?: number;
  hyperlinkList?: Array<LinkElement>;
}

export default class Hyperlinks extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    count: 'Count',
    hyperlinkList: 'HyperlinkList',
  };
  declare count?: number;
  declare hyperlinkList?: Array<LinkElement>;

  constructor(init: HyperlinksInit = {}) {
    super(init);
    this.count = init.count;
    this.hyperlinkList = init.hyperlinkList;
  }
}
