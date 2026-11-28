// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Rows from './rows.js';

/**
 * RowsResponse
 *
 * Represents the Rows Response.
 */
export interface RowsResponseInit extends CellsCloudResponseInit {
  /** A property named "Rows" of type "Rows" which has both getter and setter methods. */
  rows?: Rows;
}

export default class RowsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    rows: 'Rows',
  };
  declare rows?: Rows;

  constructor(init: RowsResponseInit = {}) {
    super(init);
    this.rows = init.rows;
  }
}
