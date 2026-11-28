// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Worksheets from './worksheets.js';

/**
 * WorksheetsResponse
 *
 * Represents the Worksheets Response.
 */
export interface WorksheetsResponseInit extends CellsCloudResponseInit {
  /** Property `Worksheets` of type `Worksheets` with the XML element name "worksheets" is defined in the class. */
  worksheets?: Worksheets;
}

export default class WorksheetsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheets: 'Worksheets',
  };
  declare worksheets?: Worksheets;

  constructor(init: WorksheetsResponseInit = {}) {
    super(init);
    this.worksheets = init.worksheets;
  }
}
