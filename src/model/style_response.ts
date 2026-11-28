// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Style from './style.js';

/**
 * StyleResponse
 *
 * Represents the Style Response.
 */
export interface StyleResponseInit extends CellsCloudResponseInit {
  /** A property named "Style" of type "Style" is defined with both getter and setter methods. */
  style?: Style;
}

export default class StyleResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    style: 'Style',
  };
  declare style?: Style;

  constructor(init: StyleResponseInit = {}) {
    super(init);
    this.style = init.style;
  }
}
