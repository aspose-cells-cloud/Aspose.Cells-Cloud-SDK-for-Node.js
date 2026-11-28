// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ArcShape from './arc_shape.js';

/**
 * ArcShapeResponse
 *
 * Represents the ArcShape Response.
 */
export interface ArcShapeResponseInit extends CellsCloudResponseInit {
  /** A public property Shape of type ArcShape that can be accessed and modified. */
  shape?: ArcShape;
}

export default class ArcShapeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: ArcShape;

  constructor(init: ArcShapeResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
