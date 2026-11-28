// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Shape from './shape.js';

/**
 * ShapeResponse
 *
 * Represents the Shape Response.
 */
export interface ShapeResponseInit extends CellsCloudResponseInit {
  /** A public property Shape of type ArcShape that can be accessed and modified. */
  shape?: Shape;
}

export default class ShapeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: Shape;

  constructor(init: ShapeResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
