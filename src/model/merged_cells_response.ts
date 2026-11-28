// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type MergedCells from './merged_cells.js';

/**
 * MergedCellsResponse
 *
 * Represents the MergedCells Response.
 */
export interface MergedCellsResponseInit extends CellsCloudResponseInit {
  /** Property Summary: Contains information about merged cells within a spreadsheet. */
  mergedCells?: MergedCells;
}

export default class MergedCellsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    mergedCells: 'MergedCells',
  };
  declare mergedCells?: MergedCells;

  constructor(init: MergedCellsResponseInit = {}) {
    super(init);
    this.mergedCells = init.mergedCells;
  }
}
