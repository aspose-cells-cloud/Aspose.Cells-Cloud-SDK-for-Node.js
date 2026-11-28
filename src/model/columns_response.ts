// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Columns from './columns.js';

/**
 * ColumnsResponse
 *
 * Represents the Columns Response.
 */
export interface ColumnsResponseInit extends CellsCloudResponseInit {
  /** This property allows access to the columns within the class. */
  columns?: Columns;
}

export default class ColumnsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    columns: 'Columns',
  };
  declare columns?: Columns;

  constructor(init: ColumnsResponseInit = {}) {
    super(init);
    this.columns = init.columns;
  }
}
