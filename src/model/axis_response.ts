// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Axis from './axis.js';

/**
 * AxisResponse
 *
 * Represents the Axis Response.
 */
export interface AxisResponseInit extends CellsCloudResponseInit {
  /** A property named "Axis" of type "Axis" with both getter and setter methods is present in the class. */
  axis?: Axis;
}

export default class AxisResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    axis: 'Axis',
  };
  declare axis?: Axis;

  constructor(init: AxisResponseInit = {}) {
    super(init);
    this.axis = init.axis;
  }
}
