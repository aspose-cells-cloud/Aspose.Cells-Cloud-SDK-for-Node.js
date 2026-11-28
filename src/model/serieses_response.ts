// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SeriesItems from './series_items.js';

/**
 * SeriesesResponse
 *
 * Represents the Serieses Response.
 */
export interface SeriesesResponseInit extends CellsCloudResponseInit {
  /** A property named "Serieses" of type "SeriesItems" is defined in the class with both getter and setter access. */
  serieses?: SeriesItems;
}

export default class SeriesesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    serieses: 'Serieses',
  };
  declare serieses?: SeriesItems;

  constructor(init: SeriesesResponseInit = {}) {
    super(init);
    this.serieses = init.serieses;
  }
}
