// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * Label
 *
 * Encapsulates the object that represents a label in a spreadsheet.
 */
export interface LabelInit extends ShapeInit {
  link?: Link;
}

export default class Label extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: LabelInit = {}) {
    super(init);
    this.link = init.link;
  }
}
