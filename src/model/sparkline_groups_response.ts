// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SparklineGroups from './sparkline_groups.js';

/**
 * SparklineGroupsResponse
 *
 * Represents the SparklineGroups Response.
 */
export interface SparklineGroupsResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "SparklineGroups" of type "SparklineGroups" for managing sparkline groups. */
  sparklineGroups?: SparklineGroups;
}

export default class SparklineGroupsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sparklineGroups: 'SparklineGroups',
  };
  declare sparklineGroups?: SparklineGroups;

  constructor(init: SparklineGroupsResponseInit = {}) {
    super(init);
    this.sparklineGroups = init.sparklineGroups;
  }
}
