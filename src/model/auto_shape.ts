// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * AutoShape
 *
 * Represents an AutoShape.
 */
export interface AutoShapeInit extends ShapeInit {
  link?: Link;
}

export default class AutoShape extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: AutoShapeInit = {}) {
    super(init);
    this.link = init.link;
  }
}
