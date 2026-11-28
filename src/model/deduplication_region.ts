// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Range from './range.js';

/**
 * DeduplicationRegion
 *
 * Represents data deduplication region.
 */
export interface DeduplicationRegionInit {
  /** Represents data range. */
  ranges?: Array<Range>;
  /** Represents worksheet name list. */
  worksheetNameList?: Array<string>;
}

export default class DeduplicationRegion extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    ranges: 'Ranges',
    worksheetNameList: 'WorksheetNameList',
  };
  declare ranges?: Array<Range>;
  declare worksheetNameList?: Array<string>;

  constructor(init: DeduplicationRegionInit = {}) {
    super();
    this.ranges = init.ranges;
    this.worksheetNameList = init.worksheetNameList;
  }
}
