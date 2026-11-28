// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ChartPoints from './chart_points.js';

/**
 * ChartPointsResponse
 *
 * Represents the ChartPoints Response.
 */
export interface ChartPointsResponseInit extends CellsCloudResponseInit {
  /** This class has a property named `ChartPoints` of type `ChartPoints` that can be accessed and modified. */
  chartPoints?: ChartPoints;
}

export default class ChartPointsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartPoints: 'ChartPoints',
  };
  declare chartPoints?: ChartPoints;

  constructor(init: ChartPointsResponseInit = {}) {
    super(init);
    this.chartPoints = init.chartPoints;
  }
}
