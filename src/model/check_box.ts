// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * CheckBox
 *
 * Represents a check box object in a worksheet.
 */
export interface CheckBoxInit extends ShapeInit {
  /** Gets or set checkbox' value. */
  checkedValue?: string;
  /** Indicates whether the combobox has 3-D shading. */
  shadow?: boolean;
  /** Indicates if the checkbox is checked or not. */
  value?: boolean;
  link?: Link;
}

export default class CheckBox extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    checkedValue: 'CheckedValue',
    shadow: 'Shadow',
    value: 'Value',
    link: 'link',
  };
  declare checkedValue?: string;
  declare shadow?: boolean;
  declare value?: boolean;
  declare link?: Link;

  constructor(init: CheckBoxInit = {}) {
    super(init);
    this.checkedValue = init.checkedValue;
    this.shadow = init.shadow;
    this.value = init.value;
    this.link = init.link;
  }
}
