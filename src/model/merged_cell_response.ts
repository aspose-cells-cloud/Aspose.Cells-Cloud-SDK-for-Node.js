// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type MergedCell from './merged_cell.js';

/**
 * MergedCellResponse
 *
 * Represents the MergedCell Response.
 */
export interface MergedCellResponseInit extends CellsCloudResponseInit {
  /** A property named "MergedCell" of type "MergedCell" which allows getting and setting its value. */
  mergedCell?: MergedCell;
}

export default class MergedCellResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    mergedCell: 'MergedCell',
  };
  declare mergedCell?: MergedCell;

  constructor(init: MergedCellResponseInit = {}) {
    super(init);
    this.mergedCell = init.mergedCell;
  }
}
