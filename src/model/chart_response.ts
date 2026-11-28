// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Chart from './chart.js';

/**
 * ChartResponse
 *
 * Represents the Chart Response.
 */
export interface ChartResponseInit extends CellsCloudResponseInit {
  /** A property named "Chart" of type Chart is defined with a getter and setter in the class. */
  chart?: Chart;
}

export default class ChartResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chart: 'Chart',
  };
  declare chart?: Chart;

  constructor(init: ChartResponseInit = {}) {
    super(init);
    this.chart = init.chart;
  }
}
