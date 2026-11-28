// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Series from './series.js';

/**
 * SeriesResponse
 *
 * Represents the Series Response.
 */
export interface SeriesResponseInit extends CellsCloudResponseInit {
  /** A public property named "Series" of type Series with both getter and setter methods. */
  series?: Series;
}

export default class SeriesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    series: 'Series',
  };
  declare series?: Series;

  constructor(init: SeriesResponseInit = {}) {
    super(init);
    this.series = init.series;
  }
}
