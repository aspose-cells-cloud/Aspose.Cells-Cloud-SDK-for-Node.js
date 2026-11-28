// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ScrollBar from './scroll_bar.js';

/**
 * ScrollBarResponse
 *
 * Represents the ScrollBar Response.
 */
export interface ScrollBarResponseInit extends CellsCloudResponseInit {
  /** The class has a public property named `Shape` of type `ScrollBar` that can be both read and written. */
  shape?: ScrollBar;
}

export default class ScrollBarResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: ScrollBar;

  constructor(init: ScrollBarResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
