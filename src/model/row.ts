// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Row
 *
 * Represents a single row in a worksheet.
 */
export interface RowInit extends LinkElementInit {
  /** Gets the group level of the row. */
  groupLevel?: number;
  /** Gets and sets the row height in unit of Points. */
  height?: number;
  /** Gets the index of this row. */
  index?: number;
  /** Indicates whether the row contains any data */
  isBlank?: boolean;
  /** Indicates that row height and default font height matches. */
  isHeightMatched?: boolean;
  /** Indicates whether the row is hidden. */
  isHidden?: boolean;
  /** Represents the style of this row. */
  style?: LinkElement;
}

export default class Row extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    groupLevel: 'GroupLevel',
    height: 'Height',
    index: 'Index',
    isBlank: 'IsBlank',
    isHeightMatched: 'IsHeightMatched',
    isHidden: 'IsHidden',
    style: 'Style',
  };
  declare groupLevel?: number;
  declare height?: number;
  declare index?: number;
  declare isBlank?: boolean;
  declare isHeightMatched?: boolean;
  declare isHidden?: boolean;
  declare style?: LinkElement;

  constructor(init: RowInit = {}) {
    super(init);
    this.groupLevel = init.groupLevel;
    this.height = init.height;
    this.index = init.index;
    this.isBlank = init.isBlank;
    this.isHeightMatched = init.isHeightMatched;
    this.isHidden = init.isHidden;
    this.style = init.style;
  }
}
