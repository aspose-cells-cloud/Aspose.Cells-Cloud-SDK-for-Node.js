// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Column from './column.js';

/**
 * ColumnResponse
 *
 * Represents the Column Response.
 */
export interface ColumnResponseInit extends CellsCloudResponseInit {
  /** This class has a public property called "Column" of type "Column" with both getter and setter methods. */
  column?: Column;
}

export default class ColumnResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    column: 'Column',
  };
  declare column?: Column;

  constructor(init: ColumnResponseInit = {}) {
    super(init);
    this.column = init.column;
  }
}
