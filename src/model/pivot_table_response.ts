// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PivotTable from './pivot_table.js';

/**
 * PivotTableResponse
 *
 * Represents the PivotTable Response.
 */
export interface PivotTableResponseInit extends CellsCloudResponseInit {
  /** PivotTable property of type PivotTable that can be both read and written. */
  pivotTable?: PivotTable;
}

export default class PivotTableResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotTable: 'PivotTable',
  };
  declare pivotTable?: PivotTable;

  constructor(init: PivotTableResponseInit = {}) {
    super(init);
    this.pivotTable = init.pivotTable;
  }
}
