// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * RectangleShape
 *
 * Represents the rectangle shape.
 */
export interface RectangleShapeInit extends ShapeInit {
  link?: Link;
}

export default class RectangleShape extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: RectangleShapeInit = {}) {
    super(init);
    this.link = init.link;
  }
}
