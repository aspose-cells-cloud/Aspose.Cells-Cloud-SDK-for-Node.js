// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * Oval
 *
 * Represents the oval shape.
 */
export interface OvalInit extends ShapeInit {
  link?: Link;
}

export default class Oval extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: OvalInit = {}) {
    super(init);
    this.link = init.link;
  }
}
