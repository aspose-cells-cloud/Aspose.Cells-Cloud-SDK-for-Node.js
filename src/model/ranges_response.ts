// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Ranges from './ranges.js';

/**
 * RangesResponse
 *
 * Represents the Ranges Response.
 */
export interface RangesResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "Ranges" of type "Ranges" that can be accessed and modified. */
  ranges?: Ranges;
}

export default class RangesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    ranges: 'Ranges',
  };
  declare ranges?: Ranges;

  constructor(init: RangesResponseInit = {}) {
    super(init);
    this.ranges = init.ranges;
  }
}
