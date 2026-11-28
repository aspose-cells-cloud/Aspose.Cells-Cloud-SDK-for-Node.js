// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Border from './border.js';

/**
 * BorderResponse
 *
 * Represents the Border Response.
 */
export interface BorderResponseInit extends CellsCloudResponseInit {
  /** This class has a public property named Border of type Border that can be both read from and written to. */
  border?: Border;
}

export default class BorderResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    border: 'Border',
  };
  declare border?: Border;

  constructor(init: BorderResponseInit = {}) {
    super(init);
    this.border = init.border;
  }
}
