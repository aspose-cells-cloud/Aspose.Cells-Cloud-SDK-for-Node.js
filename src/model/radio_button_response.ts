// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type RadioButton from './radio_button.js';

/**
 * RadioButtonResponse
 *
 * Represents the RadioButton Response.
 */
export interface RadioButtonResponseInit extends CellsCloudResponseInit {
  /** This class has a public property named "Shape" of type RadioButton with both getter and setter. */
  shape?: RadioButton;
}

export default class RadioButtonResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: RadioButton;

  constructor(init: RadioButtonResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
