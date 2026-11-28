// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Cell from './cell.js';

/**
 * RangeValueResponse
 *
 * Represents the RangeValue Response.
 */
export interface RangeValueResponseInit extends CellsCloudResponseInit {
  /** Property Summary: Contains a list of elements labeled as "Cell". */
  cellsList?: Array<Cell>;
}

export default class RangeValueResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    cellsList: 'CellsList',
  };
  declare cellsList?: Array<Cell>;

  constructor(init: RangeValueResponseInit = {}) {
    super(init);
    this.cellsList = init.cellsList;
  }
}
