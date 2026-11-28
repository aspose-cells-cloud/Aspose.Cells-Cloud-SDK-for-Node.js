// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ChartPoint from './chart_point.js';

/**
 * ChartPointResponse
 *
 * Represents the ChartPoint Response.
 */
export interface ChartPointResponseInit extends CellsCloudResponseInit {
  /** A public property "ChartPoint" that can store and retrieve instances of the "ChartPoint" data type. */
  chartPoint?: ChartPoint;
}

export default class ChartPointResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartPoint: 'ChartPoint',
  };
  declare chartPoint?: ChartPoint;

  constructor(init: ChartPointResponseInit = {}) {
    super(init);
    this.chartPoint = init.chartPoint;
  }
}
