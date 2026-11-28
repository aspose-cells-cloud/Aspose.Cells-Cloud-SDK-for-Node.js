// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type FillFormat from './fill_format.js';

/**
 * FillFormatResponse
 *
 * Represents the FillFormat Response.
 */
export interface FillFormatResponseInit extends CellsCloudResponseInit {
  /** Property Summary: Allows access to the FillFormat property to get or set fill formatting properties for an object. */
  fillFormat?: FillFormat;
}

export default class FillFormatResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fillFormat: 'FillFormat',
  };
  declare fillFormat?: FillFormat;

  constructor(init: FillFormatResponseInit = {}) {
    super(init);
    this.fillFormat = init.fillFormat;
  }
}
