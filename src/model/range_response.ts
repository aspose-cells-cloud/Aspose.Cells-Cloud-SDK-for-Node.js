// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Range from './range.js';

/**
 * RangeResponse
 *
 * Represents the Range Response.
 */
export interface RangeResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "Range" of type Range with both getter and setter methods. */
  range?: Range;
}

export default class RangeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    range: 'Range',
  };
  declare range?: Range;

  constructor(init: RangeResponseInit = {}) {
    super(init);
    this.range = init.range;
  }
}
