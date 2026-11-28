// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type LegendEntry from './legend_entry.js';

/**
 * LegendEntryResponse
 *
 * Represents the LegendEntry Response.
 */
export interface LegendEntryResponseInit extends CellsCloudResponseInit {
  /** A public property called LegendEntry of type LegendEntry with both getter and setter methods. */
  legendEntry?: LegendEntry;
}

export default class LegendEntryResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    legendEntry: 'LegendEntry',
  };
  declare legendEntry?: LegendEntry;

  constructor(init: LegendEntryResponseInit = {}) {
    super(init);
    this.legendEntry = init.legendEntry;
  }
}
