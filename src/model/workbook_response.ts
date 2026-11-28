// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Workbook from './workbook.js';

/**
 * WorkbookResponse
 *
 * Represents the Workbook Response.
 */
export interface WorkbookResponseInit extends CellsCloudResponseInit {
  /** Workbook property of the class allows access to and modification of a Workbook object. */
  workbook?: Workbook;
}

export default class WorkbookResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    workbook: 'Workbook',
  };
  declare workbook?: Workbook;

  constructor(init: WorkbookResponseInit = {}) {
    super(init);
    this.workbook = init.workbook;
  }
}
