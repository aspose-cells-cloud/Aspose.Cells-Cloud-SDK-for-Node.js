// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type OleObjects from './ole_objects.js';

/**
 * OleObjectsResponse
 *
 * Represents the OleObjects Response.
 */
export interface OleObjectsResponseInit extends CellsCloudResponseInit {
  /** Property `OleObjects` of type `OleObjects` that can be accessed and modified publicly within the class. */
  oleObjects?: OleObjects;
}

export default class OleObjectsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    oleObjects: 'OleObjects',
  };
  declare oleObjects?: OleObjects;

  constructor(init: OleObjectsResponseInit = {}) {
    super(init);
    this.oleObjects = init.oleObjects;
  }
}
