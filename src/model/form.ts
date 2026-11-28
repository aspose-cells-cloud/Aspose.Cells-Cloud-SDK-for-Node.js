// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';
import type LinkElement from './link_element.js';

/**
 * Form
 *
 * I'm happy to help! Please provide the features you would like me to summarize into one sentence for the class.
 */
export interface FormInit extends ShapeInit {
  /** A property named "FormType" of type string which can be both accessed and modified. */
  formType?: string;
  checkedValue?: string;
  shadow?: boolean;
  inputRange?: string;
  selectedIndex?: number;
  selectedValue?: string;
  selectedCell?: LinkElement;
  dropDownLines?: number;
  itemCount?: number;
  selectedCells?: Array<LinkElement>;
  selectionType?: string;
  isChecked?: boolean;
  currentValue?: number;
  min?: number;
  max?: number;
  incrementalChange?: number;
  pageChange?: number;
  isHorizontal?: boolean;
  link?: Link;
}

export default class Form extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    formType: 'FormType',
    checkedValue: 'CheckedValue',
    shadow: 'Shadow',
    inputRange: 'InputRange',
    selectedIndex: 'SelectedIndex',
    selectedValue: 'SelectedValue',
    selectedCell: 'SelectedCell',
    dropDownLines: 'DropDownLines',
    itemCount: 'ItemCount',
    selectedCells: 'SelectedCells',
    selectionType: 'SelectionType',
    isChecked: 'IsChecked',
    currentValue: 'CurrentValue',
    min: 'Min',
    max: 'Max',
    incrementalChange: 'IncrementalChange',
    pageChange: 'PageChange',
    isHorizontal: 'IsHorizontal',
    link: 'link',
  };
  declare formType?: string;
  declare checkedValue?: string;
  declare shadow?: boolean;
  declare inputRange?: string;
  declare selectedIndex?: number;
  declare selectedValue?: string;
  declare selectedCell?: LinkElement;
  declare dropDownLines?: number;
  declare itemCount?: number;
  declare selectedCells?: Array<LinkElement>;
  declare selectionType?: string;
  declare isChecked?: boolean;
  declare currentValue?: number;
  declare min?: number;
  declare max?: number;
  declare incrementalChange?: number;
  declare pageChange?: number;
  declare isHorizontal?: boolean;
  declare link?: Link;

  constructor(init: FormInit = {}) {
    super(init);
    this.formType = init.formType;
    this.checkedValue = init.checkedValue;
    this.shadow = init.shadow;
    this.inputRange = init.inputRange;
    this.selectedIndex = init.selectedIndex;
    this.selectedValue = init.selectedValue;
    this.selectedCell = init.selectedCell;
    this.dropDownLines = init.dropDownLines;
    this.itemCount = init.itemCount;
    this.selectedCells = init.selectedCells;
    this.selectionType = init.selectionType;
    this.isChecked = init.isChecked;
    this.currentValue = init.currentValue;
    this.min = init.min;
    this.max = init.max;
    this.incrementalChange = init.incrementalChange;
    this.pageChange = init.pageChange;
    this.isHorizontal = init.isHorizontal;
    this.link = init.link;
  }
}
