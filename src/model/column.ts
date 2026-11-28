// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Column
 *
 * Represents a single column in a worksheet.
 */
export interface ColumnInit extends LinkElementInit {
  /** Gets the group level of the column. */
  groupLevel?: number;
  /** Gets the index of this column. */
  index?: number;
  /** Indicates whether the column is hidden. */
  isHidden?: boolean;
  /** Gets and sets the column width in unit of characters. */
  width?: number;
  /** Gets the style of this column. */
  style?: LinkElement;
}

export default class Column extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    groupLevel: 'GroupLevel',
    index: 'Index',
    isHidden: 'IsHidden',
    width: 'Width',
    style: 'Style',
  };
  declare groupLevel?: number;
  declare index?: number;
  declare isHidden?: boolean;
  declare width?: number;
  declare style?: LinkElement;

  constructor(init: ColumnInit = {}) {
    super(init);
    this.groupLevel = init.groupLevel;
    this.index = init.index;
    this.isHidden = init.isHidden;
    this.width = init.width;
    this.style = init.style;
  }
}
