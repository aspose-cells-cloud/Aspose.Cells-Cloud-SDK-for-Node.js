// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type BrokenLink from './broken_link.js';

/**
 * BrokenLinksResponse
 *
 * Represents the response containing a list of broken external links found in a workbook.
 */
export interface BrokenLinksResponseInit extends CellsCloudResponseInit {
  brokenLinks?: Array<BrokenLink>;
}

export default class BrokenLinksResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    brokenLinks: 'BrokenLinks',
  };
  declare brokenLinks?: Array<BrokenLink>;

  constructor(init: BrokenLinksResponseInit = {}) {
    super(init);
    this.brokenLinks = init.brokenLinks;
  }
}
