// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * GroupShape
 *
 * Represents the group shape which contains the individual shapes.
 */
export interface GroupShapeInit extends ShapeInit {
  link?: Link;
}

export default class GroupShape extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: GroupShapeInit = {}) {
    super(init);
    this.link = init.link;
  }
}
