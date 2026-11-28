// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type LinkElement from './link_element.js';

/**
 * WorksheetReplaceResponse
 *
 * Represents the WorksheetReplace Response.
 */
export interface WorksheetReplaceResponseInit extends CellsCloudResponseInit {
  /** "An integer property named Matches decorated with the XmlElement attribute." */
  matches?: number;
  worksheet?: LinkElement;
}

export default class WorksheetReplaceResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    matches: 'Matches',
    worksheet: 'Worksheet',
  };
  declare matches?: number;
  declare worksheet?: LinkElement;

  constructor(init: WorksheetReplaceResponseInit = {}) {
    super(init);
    this.matches = init.matches;
    this.worksheet = init.worksheet;
  }
}
