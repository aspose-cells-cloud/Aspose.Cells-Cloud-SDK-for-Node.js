// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Walls from './walls.js';

/**
 * WallsResponse
 *
 * Represents the Walls Response.
 */
export interface WallsResponseInit extends CellsCloudResponseInit {
  /** The class has a public property named `Walls` of type `Walls`. */
  walls?: Walls;
}

export default class WallsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    walls: 'Walls',
  };
  declare walls?: Walls;

  constructor(init: WallsResponseInit = {}) {
    super(init);
    this.walls = init.walls;
  }
}
