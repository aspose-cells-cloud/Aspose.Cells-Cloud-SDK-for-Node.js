// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Cells from './cells.js';

/**
 * CellsResponse
 *
 * Represents the Cells Response.
 */
export interface CellsResponseInit extends CellsCloudResponseInit {
  /** Property Summary: The class has a property called "Cells" which is annotated with the [XmlElement("cells")] attribute. */
  cells?: Cells;
}

export default class CellsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    cells: 'Cells',
  };
  declare cells?: Cells;

  constructor(init: CellsResponseInit = {}) {
    super(init);
    this.cells = init.cells;
  }
}
