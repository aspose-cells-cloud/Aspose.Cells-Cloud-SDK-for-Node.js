// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type AggregateResultByColor from './aggregate_result_by_color.js';

/**
 * AggregateResultByColorResponse
 *
 * Represents the response containing aggregate results grouped and summarized by cell color.
 */
export interface AggregateResultByColorResponseInit extends CellsCloudResponseInit {
  aggregateResults?: Array<AggregateResultByColor>;
}

export default class AggregateResultByColorResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    aggregateResults: 'AggregateResults',
  };
  declare aggregateResults?: Array<AggregateResultByColor>;

  constructor(init: AggregateResultByColorResponseInit = {}) {
    super(init);
    this.aggregateResults = init.aggregateResults;
  }
}
