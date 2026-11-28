// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type MultipleFilter from './multiple_filter.js';

/**
 * MultipleFilters
 *
 * Represents the multiple filter collection.
 */
export interface MultipleFiltersInit {
  /** A nullable boolean property that determines if a blank space should be matched. */
  matchBlank?: boolean;
  multipleFilterList?: Array<MultipleFilter>;
}

export default class MultipleFilters extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    matchBlank: 'MatchBlank',
    multipleFilterList: 'MultipleFilterList',
  };
  declare matchBlank?: boolean;
  declare multipleFilterList?: Array<MultipleFilter>;

  constructor(init: MultipleFiltersInit = {}) {
    super();
    this.matchBlank = init.matchBlank;
    this.multipleFilterList = init.multipleFilterList;
  }
}
