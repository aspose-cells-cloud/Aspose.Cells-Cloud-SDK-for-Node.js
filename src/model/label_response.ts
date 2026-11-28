// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Label from './label.js';

/**
 * LabelResponse
 *
 * Represents the Label Response.
 */
export interface LabelResponseInit extends CellsCloudResponseInit {
  /** The property "Shape" is of type Label and has both a getter and a setter. */
  shape?: Label;
}

export default class LabelResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: Label;

  constructor(init: LabelResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
