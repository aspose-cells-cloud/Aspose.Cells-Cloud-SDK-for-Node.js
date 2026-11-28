// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SingleValue from './single_value.js';

/**
 * SingleValueResponse
 *
 * Represents the SingleValue Response.
 */
export interface SingleValueResponseInit extends CellsCloudResponseInit {
  /** A property named "Value" of type "SingleValue" that can be accessed and modified is declared in the class. */
  value?: SingleValue;
}

export default class SingleValueResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    value: 'Value',
  };
  declare value?: SingleValue;

  constructor(init: SingleValueResponseInit = {}) {
    super(init);
    this.value = init.value;
  }
}
