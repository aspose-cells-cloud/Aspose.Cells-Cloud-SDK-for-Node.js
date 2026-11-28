// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Line from './line.js';

/**
 * LineResponse
 *
 * Represents the Line Response.
 */
export interface LineResponseInit extends CellsCloudResponseInit {
  /** A public property named "Line" of type Line with both getter and setter methods. */
  line?: Line;
}

export default class LineResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    line: 'Line',
  };
  declare line?: Line;

  constructor(init: LineResponseInit = {}) {
    super(init);
    this.line = init.line;
  }
}
