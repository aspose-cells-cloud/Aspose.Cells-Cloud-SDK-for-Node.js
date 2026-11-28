// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type HorizontalPageBreaks from './horizontal_page_breaks.js';

/**
 * HorizontalPageBreaksResponse
 *
 * Represents the HorizontalPageBreaks Response.
 */
export interface HorizontalPageBreaksResponseInit extends CellsCloudResponseInit {
  /** The property "HorizontalPageBreaks" allows getting and setting horizontal page breaks for the class. */
  horizontalPageBreaks?: HorizontalPageBreaks;
}

export default class HorizontalPageBreaksResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    horizontalPageBreaks: 'HorizontalPageBreaks',
  };
  declare horizontalPageBreaks?: HorizontalPageBreaks;

  constructor(init: HorizontalPageBreaksResponseInit = {}) {
    super(init);
    this.horizontalPageBreaks = init.horizontalPageBreaks;
  }
}
