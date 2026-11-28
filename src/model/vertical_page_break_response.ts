// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type VerticalPageBreak from './vertical_page_break.js';

/**
 * VerticalPageBreakResponse
 *
 * Represents the VerticalPageBreak Response.
 */
export interface VerticalPageBreakResponseInit extends CellsCloudResponseInit {
  /** The class has a property that represents a vertical page break. */
  verticalPageBreak?: VerticalPageBreak;
}

export default class VerticalPageBreakResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    verticalPageBreak: 'VerticalPageBreak',
  };
  declare verticalPageBreak?: VerticalPageBreak;

  constructor(init: VerticalPageBreakResponseInit = {}) {
    super(init);
    this.verticalPageBreak = init.verticalPageBreak;
  }
}
