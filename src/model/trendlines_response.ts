// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Trendlines from './trendlines.js';

/**
 * TrendlinesResponse
 *
 * Represents the Trendlines Response.
 */
export interface TrendlinesResponseInit extends CellsCloudResponseInit {
  /** This property allows access to the Trendlines feature and set new values for it. */
  trendlines?: Trendlines;
}

export default class TrendlinesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    trendlines: 'Trendlines',
  };
  declare trendlines?: Trendlines;

  constructor(init: TrendlinesResponseInit = {}) {
    super(init);
    this.trendlines = init.trendlines;
  }
}
