// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ComboBox from './combo_box.js';

/**
 * ComboBoxResponse
 *
 * Represents the ComboBox Response.
 */
export interface ComboBoxResponseInit extends CellsCloudResponseInit {
  /** A public property of type ComboBox named Shape with get and set accessors. */
  shape?: ComboBox;
}

export default class ComboBoxResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: ComboBox;

  constructor(init: ComboBoxResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
