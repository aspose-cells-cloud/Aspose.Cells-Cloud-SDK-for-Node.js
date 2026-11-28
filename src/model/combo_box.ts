// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';
import type LinkElement from './link_element.js';

/**
 * ComboBox
 *
 * Represents the control form ComboBox.
 */
export interface ComboBoxInit extends ShapeInit {
  /** Gets or sets the number of list lines displayed in the drop-down portion of a combo box. */
  dropDownLines?: number;
  /** Property Summary: Contains a public string property named "InputRange" with both get and set accessors. */
  inputRange?: string;
  /** Gets the selected cell in the input range of the combo box. */
  selectedCell?: LinkElement;
  /** Gets or sets the index number of the currently selected item in a list box or combo box. Zero-based. */
  selectedIndex?: number;
  /** Gets the selected value of the combox box. */
  selectedValue?: string;
  /** Indicates whether the combobox has 3-D shading. */
  shadow?: boolean;
  link?: Link;
}

export default class ComboBox extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dropDownLines: 'DropDownLines',
    inputRange: 'InputRange',
    selectedCell: 'SelectedCell',
    selectedIndex: 'SelectedIndex',
    selectedValue: 'SelectedValue',
    shadow: 'Shadow',
    link: 'link',
  };
  declare dropDownLines?: number;
  declare inputRange?: string;
  declare selectedCell?: LinkElement;
  declare selectedIndex?: number;
  declare selectedValue?: string;
  declare shadow?: boolean;
  declare link?: Link;

  constructor(init: ComboBoxInit = {}) {
    super(init);
    this.dropDownLines = init.dropDownLines;
    this.inputRange = init.inputRange;
    this.selectedCell = init.selectedCell;
    this.selectedIndex = init.selectedIndex;
    this.selectedValue = init.selectedValue;
    this.shadow = init.shadow;
    this.link = init.link;
  }
}
