// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ChartArea from './chart_area.js';

/**
 * ChartAreaResponse
 *
 * Represents the ChartArea Response.
 */
export interface ChartAreaResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "ChartArea" of type ChartArea with a getter and setter. */
  chartArea?: ChartArea;
}

export default class ChartAreaResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartArea: 'ChartArea',
  };
  declare chartArea?: ChartArea;

  constructor(init: ChartAreaResponseInit = {}) {
    super(init);
    this.chartArea = init.chartArea;
  }
}
