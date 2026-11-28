// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * TextBox
 *
 * Encapsulates the object that represents a textbox in a spreadsheet.
 */
export interface TextBoxInit extends ShapeInit {
  link?: Link;
}

export default class TextBox extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: TextBoxInit = {}) {
    super(init);
    this.link = init.link;
  }
}
