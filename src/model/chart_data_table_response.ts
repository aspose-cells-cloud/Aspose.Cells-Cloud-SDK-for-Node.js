// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ChartDataTable from './chart_data_table.js';

/**
 * ChartDataTableResponse
 *
 * Represents the ChartDataTable Response.
 */
export interface ChartDataTableResponseInit extends CellsCloudResponseInit {
  /** This property allows access to a ChartDataTable object for storing and manipulating data related to a chart. */
  chartDataTable?: ChartDataTable;
}

export default class ChartDataTableResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartDataTable: 'ChartDataTable',
  };
  declare chartDataTable?: ChartDataTable;

  constructor(init: ChartDataTableResponseInit = {}) {
    super(init);
    this.chartDataTable = init.chartDataTable;
  }
}
