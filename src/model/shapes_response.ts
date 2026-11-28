// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Shapes from './shapes.js';

/**
 * ShapesResponse
 *
 * Represents the Shapes Response.
 */
export interface ShapesResponseInit extends CellsCloudResponseInit {
  /** The class has a property called "Shapes" with XML serialization attribute "XmlElement" for specifying the element name in the XML representation. */
  shapes?: Shapes;
}

export default class ShapesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shapes: 'Shapes',
  };
  declare shapes?: Shapes;

  constructor(init: ShapesResponseInit = {}) {
    super(init);
    this.shapes = init.shapes;
  }
}
