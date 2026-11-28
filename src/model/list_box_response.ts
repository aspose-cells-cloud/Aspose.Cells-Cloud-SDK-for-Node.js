// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ListBox from './list_box.js';

/**
 * ListBoxResponse
 *
 * Represents the ListBox Response.
 */
export interface ListBoxResponseInit extends CellsCloudResponseInit {
  /** A property "Shape" of type ListBox with read and write access is available for the class. */
  shape?: ListBox;
}

export default class ListBoxResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: ListBox;

  constructor(init: ListBoxResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
