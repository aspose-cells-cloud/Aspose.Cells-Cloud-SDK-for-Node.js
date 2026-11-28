// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type GroupBox from './group_box.js';
import type Link from './link.js';

/**
 * RadioButton
 *
 * Represents a radio button.
 */
export interface RadioButtonInit extends ShapeInit {
  /** Gets the GroupBox that contains this RadioButton. */
  groupBox?: GroupBox;
  /** Indicates if the radiobutton is checked or not. */
  isChecked?: boolean;
  /** Indicates whether the combobox has 3-D shading. */
  shadow?: boolean;
  link?: Link;
}

export default class RadioButton extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    groupBox: 'GroupBox',
    isChecked: 'IsChecked',
    shadow: 'Shadow',
    link: 'link',
  };
  declare groupBox?: GroupBox;
  declare isChecked?: boolean;
  declare shadow?: boolean;
  declare link?: Link;

  constructor(init: RadioButtonInit = {}) {
    super(init);
    this.groupBox = init.groupBox;
    this.isChecked = init.isChecked;
    this.shadow = init.shadow;
    this.link = init.link;
  }
}
