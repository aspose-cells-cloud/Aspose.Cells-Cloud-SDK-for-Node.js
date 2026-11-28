// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DiscUsage
 *
 * Class for disc space information.
 */
export interface DiscUsageInit {
  /** Application used disc space. */
  usedSize?: number;
  /** Total disc space. */
  totalSize?: number;
}

export default class DiscUsage extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    usedSize: 'UsedSize',
    totalSize: 'TotalSize',
  };
  declare usedSize?: number;
  declare totalSize?: number;

  constructor(init: DiscUsageInit = {}) {
    super();
    this.usedSize = init.usedSize;
    this.totalSize = init.totalSize;
  }
}
