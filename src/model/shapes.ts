// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Shapes
 *
 * Represents all the shape in a worksheet/chart.
 */
export interface ShapesInit extends LinkElementInit {
  /** A public property named "ShapeList" of type List LinkElement for storing a collection of link elements. */
  shapeList?: Array<LinkElement>;
}

export default class Shapes extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shapeList: 'ShapeList',
  };
  declare shapeList?: Array<LinkElement>;

  constructor(init: ShapesInit = {}) {
    super(init);
    this.shapeList = init.shapeList;
  }
}
