// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Legend from './legend.js';

/**
 * LegendResponse
 *
 * Represents the Legend Response.
 */
export interface LegendResponseInit extends CellsCloudResponseInit {
  /** This class has a public property called "Legend" of type "Legend" which has both a getter and a setter. */
  legend?: Legend;
}

export default class LegendResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    legend: 'Legend',
  };
  declare legend?: Legend;

  constructor(init: LegendResponseInit = {}) {
    super(init);
    this.legend = init.legend;
  }
}
