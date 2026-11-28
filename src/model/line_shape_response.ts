// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type LineShape from './line_shape.js';

/**
 * LineShapeResponse
 *
 * Represents the LineShape Response.
 */
export interface LineShapeResponseInit extends CellsCloudResponseInit {
  /** The class has a public property called Shape of type LineShape that can be both accessed and modified. */
  shape?: LineShape;
}

export default class LineShapeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: LineShape;

  constructor(init: LineShapeResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
