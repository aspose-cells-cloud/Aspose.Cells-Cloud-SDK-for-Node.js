// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PivotFilter from './pivot_filter.js';

/**
 * PivotFiltersResponse
 *
 * Represents the PivotFilters Response.
 */
export interface PivotFiltersResponseInit extends CellsCloudResponseInit {
  /** Property summary: Contains a list of PivotFilter objects. */
  pivotFilters?: Array<PivotFilter>;
}

export default class PivotFiltersResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotFilters: 'PivotFilters',
  };
  declare pivotFilters?: Array<PivotFilter>;

  constructor(init: PivotFiltersResponseInit = {}) {
    super(init);
    this.pivotFilters = init.pivotFilters;
  }
}
