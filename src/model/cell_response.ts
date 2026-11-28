// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Cell from './cell.js';

/**
 * CellResponse
 *
 * Represents the Cell Response.
 */
export interface CellResponseInit extends CellsCloudResponseInit {
  /** A property named "Cell" of type "Cell" that has both a getter and a setter. */
  cell?: Cell;
}

export default class CellResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    cell: 'Cell',
  };
  declare cell?: Cell;

  constructor(init: CellResponseInit = {}) {
    super(init);
    this.cell = init.cell;
  }
}
