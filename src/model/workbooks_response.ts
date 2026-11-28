// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type LinkElement from './link_element.js';

/**
 * WorkbooksResponse
 *
 * Represents the Workbooks Response.
 */
export interface WorkbooksResponseInit extends CellsCloudResponseInit {
  /** Property Summary: Contains a list of "Workbook" elements under the "Workbooks" array in XML format. */
  workbooks?: Array<LinkElement>;
}

export default class WorkbooksResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    workbooks: 'Workbooks',
  };
  declare workbooks?: Array<LinkElement>;

  constructor(init: WorkbooksResponseInit = {}) {
    super(init);
    this.workbooks = init.workbooks;
  }
}
