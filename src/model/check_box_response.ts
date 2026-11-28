// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CheckBox from './check_box.js';

/**
 * CheckBoxResponse
 *
 * Represents the CheckBox Response.
 */
export interface CheckBoxResponseInit extends CellsCloudResponseInit {
  /** A public property named Shape of type CheckBox is defined with both get and set accessors. */
  shape?: CheckBox;
}

export default class CheckBoxResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: CheckBox;

  constructor(init: CheckBoxResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
