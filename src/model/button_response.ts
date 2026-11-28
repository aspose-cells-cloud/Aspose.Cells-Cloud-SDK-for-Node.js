// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Button from './button.js';

/**
 * ButtonResponse
 *
 * Represents the Button Response.
 */
export interface ButtonResponseInit extends CellsCloudResponseInit {
  /** The class has a property named "Shape" of type Button that can be both read and written. */
  shape?: Button;
}

export default class ButtonResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: Button;

  constructor(init: ButtonResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
