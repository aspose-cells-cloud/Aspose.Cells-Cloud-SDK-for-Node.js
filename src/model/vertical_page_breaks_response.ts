// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type VerticalPageBreaks from './vertical_page_breaks.js';

/**
 * VerticalPageBreaksResponse
 *
 * Represents the VerticalPageBreaks Response.
 */
export interface VerticalPageBreaksResponseInit extends CellsCloudResponseInit {
  /** This class has a property named VerticalPageBreaks of type VerticalPageBreaks that can be both read from and written to. */
  verticalPageBreaks?: VerticalPageBreaks;
}

export default class VerticalPageBreaksResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    verticalPageBreaks: 'VerticalPageBreaks',
  };
  declare verticalPageBreaks?: VerticalPageBreaks;

  constructor(init: VerticalPageBreaksResponseInit = {}) {
    super(init);
    this.verticalPageBreaks = init.verticalPageBreaks;
  }
}
