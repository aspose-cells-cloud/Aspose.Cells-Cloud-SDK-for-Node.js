// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * ChartShape
 *
 * Chart shape object
 */
export interface ChartShapeInit extends ShapeInit {
  link?: Link;
}

export default class ChartShape extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: ChartShapeInit = {}) {
    super(init);
    this.link = init.link;
  }
}
