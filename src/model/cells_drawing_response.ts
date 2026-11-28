// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CellsDrawing from './cells_drawing.js';

/**
 * CellsDrawingResponse
 *
 * Represents the CellsDrawing Response.
 */
export interface CellsDrawingResponseInit extends CellsCloudResponseInit {
  /** This class has a public property named Shape of type CellsDrawing. */
  shape?: CellsDrawing;
}

export default class CellsDrawingResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: CellsDrawing;

  constructor(init: CellsDrawingResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
