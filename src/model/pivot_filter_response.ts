// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PivotFilter from './pivot_filter.js';

/**
 * PivotFilterResponse
 *
 * Represents the PivotFilter Response.
 */
export interface PivotFilterResponseInit extends CellsCloudResponseInit {
  /** Property Summary: Contains a pivot filter for data manipulation. */
  pivotFilter?: PivotFilter;
}

export default class PivotFilterResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotFilter: 'PivotFilter',
  };
  declare pivotFilter?: PivotFilter;

  constructor(init: PivotFilterResponseInit = {}) {
    super(init);
    this.pivotFilter = init.pivotFilter;
  }
}
