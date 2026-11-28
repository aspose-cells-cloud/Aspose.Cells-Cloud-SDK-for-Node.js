// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';
import type LinkElement from './link_element.js';

/**
 * ListBox
 *
 * Represents a list box object.
 */
export interface ListBoxInit extends ShapeInit {
  /** This property stores the input range for the class. */
  inputRange?: string;
  /** Gets the number of items in the list box. */
  itemCount?: number;
  /** Specifies the amount by which the control's value is changed when the user clicks on the scrollbar's page up or page down region. */
  pageChange?: number;
  /** Gets the selected cells. Returns null if the input range is not set or no item is selected */
  selectedCells?: Array<LinkElement>;
  /** Gets or sets the index number of the currently selected item in a list box or combo box. Zero-based. */
  selectedIndex?: number;
  /** Gets or sets the selection mode of the specified list box. */
  selectionType?: string;
  /** Indicates whether the combobox has 3-D shading. */
  shadow?: boolean;
  link?: Link;
}

export default class ListBox extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    inputRange: 'InputRange',
    itemCount: 'ItemCount',
    pageChange: 'PageChange',
    selectedCells: 'SelectedCells',
    selectedIndex: 'SelectedIndex',
    selectionType: 'SelectionType',
    shadow: 'Shadow',
    link: 'link',
  };
  declare inputRange?: string;
  declare itemCount?: number;
  declare pageChange?: number;
  declare selectedCells?: Array<LinkElement>;
  declare selectedIndex?: number;
  declare selectionType?: string;
  declare shadow?: boolean;
  declare link?: Link;

  constructor(init: ListBoxInit = {}) {
    super(init);
    this.inputRange = init.inputRange;
    this.itemCount = init.itemCount;
    this.pageChange = init.pageChange;
    this.selectedCells = init.selectedCells;
    this.selectedIndex = init.selectedIndex;
    this.selectionType = init.selectionType;
    this.shadow = init.shadow;
    this.link = init.link;
  }
}
