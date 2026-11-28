// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type GroupBox from './group_box.js';

/**
 * GroupBoxResponse
 *
 * Represents the GroupBox Response.
 */
export interface GroupBoxResponseInit extends CellsCloudResponseInit {
  /** The class has a property named "Shape" of type GroupBox that can be accessed and modified. */
  shape?: GroupBox;
}

export default class GroupBoxResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: GroupBox;

  constructor(init: GroupBoxResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
