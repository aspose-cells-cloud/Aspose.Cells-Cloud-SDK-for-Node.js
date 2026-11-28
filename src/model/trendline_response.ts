// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Trendline from './trendline.js';

/**
 * TrendlineResponse
 *
 * Represents the Trendline Response.
 */
export interface TrendlineResponseInit extends CellsCloudResponseInit {
  /** The class has a public property called "Trendline" of type "Trendline" that can be accessed and modified. */
  trendline?: Trendline;
}

export default class TrendlineResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    trendline: 'Trendline',
  };
  declare trendline?: Trendline;

  constructor(init: TrendlineResponseInit = {}) {
    super(init);
    this.trendline = init.trendline;
  }
}
