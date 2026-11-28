// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type AutoShapes from './auto_shapes.js';

/**
 * AutoShapesResponse
 *
 * Represents the AutoShapes Response.
 */
export interface AutoShapesResponseInit extends CellsCloudResponseInit {
  /** The class has a property named "AutoShapes" decorated with the XmlElement attribute "shapes". */
  autoShapes?: AutoShapes;
}

export default class AutoShapesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoShapes: 'AutoShapes',
  };
  declare autoShapes?: AutoShapes;

  constructor(init: AutoShapesResponseInit = {}) {
    super(init);
    this.autoShapes = init.autoShapes;
  }
}
