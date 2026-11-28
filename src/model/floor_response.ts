// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Floor from './floor.js';

/**
 * FloorResponse
 *
 * Represents the Floor Response.
 */
export interface FloorResponseInit extends CellsCloudResponseInit {
  /** This class has a public property "Floor" of type "Floor" with both a getter and a setter. */
  floor?: Floor;
}

export default class FloorResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    floor: 'Floor',
  };
  declare floor?: Floor;

  constructor(init: FloorResponseInit = {}) {
    super(init);
    this.floor = init.floor;
  }
}
