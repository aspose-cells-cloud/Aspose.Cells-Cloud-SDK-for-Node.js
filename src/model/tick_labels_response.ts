// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TickLabels from './tick_labels.js';

/**
 * TickLabelsResponse
 *
 * Represents the TickLabels Response.
 */
export interface TickLabelsResponseInit extends CellsCloudResponseInit {
  /** Property that represents tick labels for a class. */
  tickLabels?: TickLabels;
}

export default class TickLabelsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    tickLabels: 'TickLabels',
  };
  declare tickLabels?: TickLabels;

  constructor(init: TickLabelsResponseInit = {}) {
    super(init);
    this.tickLabels = init.tickLabels;
  }
}
