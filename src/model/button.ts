// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * Button
 *
 * Represents the Forms control: Button
 */
export interface ButtonInit extends ShapeInit {
  link?: Link;
}

export default class Button extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: ButtonInit = {}) {
    super(init);
    this.link = init.link;
  }
}
