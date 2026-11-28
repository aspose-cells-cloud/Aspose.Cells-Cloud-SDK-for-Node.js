// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type AutoFilter from './auto_filter.js';

/**
 * AutoFilterResponse
 *
 * Represents the AutoFilter Response.
 */
export interface AutoFilterResponseInit extends CellsCloudResponseInit {
  /** A property named "AutoFilter" with a type of "AutoFilter" that can be read from and written to. */
  autoFilter?: AutoFilter;
}

export default class AutoFilterResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoFilter: 'AutoFilter',
  };
  declare autoFilter?: AutoFilter;

  constructor(init: AutoFilterResponseInit = {}) {
    super(init);
    this.autoFilter = init.autoFilter;
  }
}
