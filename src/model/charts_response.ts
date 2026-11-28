// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Charts from './charts.js';

/**
 * ChartsResponse
 *
 * Represents the Charts Response.
 */
export interface ChartsResponseInit extends CellsCloudResponseInit {
  /** Property Summary: Includes an XML element named "charts" that contains a property of type Charts.Charts. */
  charts?: Charts;
}

export default class ChartsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    charts: 'Charts',
  };
  declare charts?: Charts;

  constructor(init: ChartsResponseInit = {}) {
    super(init);
    this.charts = init.charts;
  }
}
