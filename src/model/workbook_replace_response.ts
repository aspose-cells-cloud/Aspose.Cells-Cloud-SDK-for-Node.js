// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type LinkElement from './link_element.js';

/**
 * WorkbookReplaceResponse
 *
 * Represents the WorkbookReplace Response.
 */
export interface WorkbookReplaceResponseInit extends CellsCloudResponseInit {
  /** Property summary: An integer property named "Matches" with an XmlElement attribute. */
  matches?: number;
  workbook?: LinkElement;
}

export default class WorkbookReplaceResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    matches: 'Matches',
    workbook: 'Workbook',
  };
  declare matches?: number;
  declare workbook?: LinkElement;

  constructor(init: WorkbookReplaceResponseInit = {}) {
    super(init);
    this.matches = init.matches;
    this.workbook = init.workbook;
  }
}
