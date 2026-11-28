// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type CellArea from './cell_area.js';

/**
 * Hyperlink
 *
 * Encapsulates the object that represents a hyperlink.
 */
export interface HyperlinkInit extends LinkElementInit {
  /** Represents the address of a hyperlink. */
  address?: string;
  /** Gets the range of hyperlink. */
  area?: CellArea;
  /** Returns or sets the ScreenTip text for the specified hyperlink. */
  screenTip?: string;
  /** Represents the text to be displayed for the specified hyperlink. The default value is the address of the hyperlink. */
  textToDisplay?: string;
  /** Gets the link type. */
  linkType?: string;
}

export default class Hyperlink extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    address: 'Address',
    area: 'Area',
    screenTip: 'ScreenTip',
    textToDisplay: 'TextToDisplay',
    linkType: 'LinkType',
  };
  declare address?: string;
  declare area?: CellArea;
  declare screenTip?: string;
  declare textToDisplay?: string;
  declare linkType?: string;

  constructor(init: HyperlinkInit = {}) {
    super(init);
    this.address = init.address;
    this.area = init.area;
    this.screenTip = init.screenTip;
    this.textToDisplay = init.textToDisplay;
    this.linkType = init.linkType;
  }
}
