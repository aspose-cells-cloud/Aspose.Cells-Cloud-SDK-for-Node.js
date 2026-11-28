// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Worksheet from './worksheet.js';

/**
 * WorksheetResponse
 *
 * Represents the Worksheet Response.
 */
export interface WorksheetResponseInit extends CellsCloudResponseInit {
  /** The class has a property called "Worksheet" of type "Worksheet" that can be accessed and modified. */
  worksheet?: Worksheet;
}

export default class WorksheetResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheet: 'Worksheet',
  };
  declare worksheet?: Worksheet;

  constructor(init: WorksheetResponseInit = {}) {
    super(init);
    this.worksheet = init.worksheet;
  }
}
