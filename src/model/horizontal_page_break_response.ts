// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type HorizontalPageBreak from './horizontal_page_break.js';

/**
 * HorizontalPageBreakResponse
 *
 * Represents the HorizontalPageBreak Response.
 */
export interface HorizontalPageBreakResponseInit extends CellsCloudResponseInit {
  /** HorizontalPageBreak is a property of the class that represents a horizontal page break. */
  horizontalPageBreak?: HorizontalPageBreak;
}

export default class HorizontalPageBreakResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    horizontalPageBreak: 'HorizontalPageBreak',
  };
  declare horizontalPageBreak?: HorizontalPageBreak;

  constructor(init: HorizontalPageBreakResponseInit = {}) {
    super(init);
    this.horizontalPageBreak = init.horizontalPageBreak;
  }
}
