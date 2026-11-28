// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type LegendEntries from './legend_entries.js';

/**
 * LegendEntriesResponse
 *
 * Represents the LegendEntries Response.
 */
export interface LegendEntriesResponseInit extends CellsCloudResponseInit {
  /** Property Summary: The class includes a property for managing legend entries. */
  legendEntries?: LegendEntries;
}

export default class LegendEntriesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    legendEntries: 'LegendEntries',
  };
  declare legendEntries?: LegendEntries;

  constructor(init: LegendEntriesResponseInit = {}) {
    super(init);
    this.legendEntries = init.legendEntries;
  }
}
