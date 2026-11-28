// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * MergedCells
 *
 * Sure, could you please provide me with the features you would like me to summarize?
 */
export interface MergedCellsInit extends LinkElementInit {
  /** An integer property labeled as "count" and marked as an XML element in the class. */
  count?: number;
  mergedCellList?: Array<LinkElement>;
}

export default class MergedCells extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    count: 'Count',
    mergedCellList: 'MergedCellList',
  };
  declare count?: number;
  declare mergedCellList?: Array<LinkElement>;

  constructor(init: MergedCellsInit = {}) {
    super(init);
    this.count = init.count;
    this.mergedCellList = init.mergedCellList;
  }
}
