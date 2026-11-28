// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TextBox from './text_box.js';

/**
 * TextBoxResponse
 *
 * Represents the TextBox Response.
 */
export interface TextBoxResponseInit extends CellsCloudResponseInit {
  /** A public property named "Shape" of type TextBox is defined with both get and set accessors. */
  shape?: TextBox;
}

export default class TextBoxResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: TextBox;

  constructor(init: TextBoxResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
