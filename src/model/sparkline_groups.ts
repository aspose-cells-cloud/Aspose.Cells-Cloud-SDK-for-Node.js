// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type SparklineGroup from './sparkline_group.js';

/**
 * SparklineGroups
 *
 * Encapsulates a collection of Aspose.Cells.Charts.SparklineGroup objects.
 */
export interface SparklineGroupsInit {
  /** Encapsulates a collection of Aspose.Cells.Charts.SparklineGroup objects. */
  sparklineGroupList?: Array<SparklineGroup>;
}

export default class SparklineGroups extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sparklineGroupList: 'SparklineGroupList',
  };
  declare sparklineGroupList?: Array<SparklineGroup>;

  constructor(init: SparklineGroupsInit = {}) {
    super();
    this.sparklineGroupList = init.sparklineGroupList;
  }
}
