// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type RectangleShape from './rectangle_shape.js';

/**
 * RectangleShapeResponse
 *
 * Represents the RectangleShape Response.
 */
export interface RectangleShapeResponseInit extends CellsCloudResponseInit {
  /** A public property named "Shape" that is of type RectangleShape and can be both accessed and modified. */
  shape?: RectangleShape;
}

export default class RectangleShapeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: RectangleShape;

  constructor(init: RectangleShapeResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
