// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PivotTables from './pivot_tables.js';

/**
 * PivotTablesResponse
 *
 * Represents the PivotTables Response.
 */
export interface PivotTablesResponseInit extends CellsCloudResponseInit {
  /** This class has a property named PivotTables of type PivotTables that can be both accessed and modified. */
  pivotTables?: PivotTables;
}

export default class PivotTablesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotTables: 'PivotTables',
  };
  declare pivotTables?: PivotTables;

  constructor(init: PivotTablesResponseInit = {}) {
    super(init);
    this.pivotTables = init.pivotTables;
  }
}
