// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type DropBars from './drop_bars.js';

/**
 * DropBarsResponse
 *
 * Represents the DropBars Response.
 */
export interface DropBarsResponseInit extends CellsCloudResponseInit {
  /** The class has a property named `DropBars` of type `DropBars` with both getter and setter methods. */
  dropBars?: DropBars;
}

export default class DropBarsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dropBars: 'DropBars',
  };
  declare dropBars?: DropBars;

  constructor(init: DropBarsResponseInit = {}) {
    super(init);
    this.dropBars = init.dropBars;
  }
}
