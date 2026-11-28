// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * CellsDrawing
 *
 * Represents the auto shape and drawing object.
 */
export interface CellsDrawingInit extends ShapeInit {
  link?: Link;
}

export default class CellsDrawing extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: CellsDrawingInit = {}) {
    super(init);
    this.link = init.link;
  }
}
