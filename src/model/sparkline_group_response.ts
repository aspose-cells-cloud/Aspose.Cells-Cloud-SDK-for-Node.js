// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SparklineGroup from './sparkline_group.js';

/**
 * SparklineGroupResponse
 *
 * Represents the SparklineGroup Response.
 */
export interface SparklineGroupResponseInit extends CellsCloudResponseInit {
  /** A property that allows access to a Sparkline group containing multiple Sparkline objects. */
  sparklineGroup?: SparklineGroup;
}

export default class SparklineGroupResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sparklineGroup: 'SparklineGroup',
  };
  declare sparklineGroup?: SparklineGroup;

  constructor(init: SparklineGroupResponseInit = {}) {
    super(init);
    this.sparklineGroup = init.sparklineGroup;
  }
}
