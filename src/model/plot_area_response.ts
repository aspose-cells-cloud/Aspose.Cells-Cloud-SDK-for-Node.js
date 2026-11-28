// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PlotArea from './plot_area.js';

/**
 * PlotAreaResponse
 *
 * Represents the PlotArea Response.
 */
export interface PlotAreaResponseInit extends CellsCloudResponseInit {
  /** A property that allows getting and setting the PlotArea for the class. */
  plotArea?: PlotArea;
}

export default class PlotAreaResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    plotArea: 'PlotArea',
  };
  declare plotArea?: PlotArea;

  constructor(init: PlotAreaResponseInit = {}) {
    super(init);
    this.plotArea = init.plotArea;
  }
}
