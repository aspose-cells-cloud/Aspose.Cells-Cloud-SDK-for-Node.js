// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Row from './row.js';

/**
 * RowResponse
 *
 * Represents the Row Response.
 */
export interface RowResponseInit extends CellsCloudResponseInit {
  /** This class has a public property named "Row" of type "Row" with both get and set accessors. */
  row?: Row;
}

export default class RowResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    row: 'Row',
  };
  declare row?: Row;

  constructor(init: RowResponseInit = {}) {
    super(init);
    this.row = init.row;
  }
}
