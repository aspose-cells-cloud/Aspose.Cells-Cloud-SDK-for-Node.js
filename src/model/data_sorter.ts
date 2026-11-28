// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSorterKey from './data_sorter_key.js';
import type SortKey from './sort_key.js';

/**
 * DataSorter
 *
 * Summary description for DataSorter.
 */
export interface DataSorterInit {
  /** Gets and sets whether case sensitive when comparing string. */
  caseSensitive?: boolean;
  /** Represents whether the range has headers. */
  hasHeaders?: boolean;
  /** Gets the key list of data sorter. */
  keyList?: Array<SortKey>;
  /** True means that sorting orientation is from left to right. False means that sorting orientation is from top to bottom. The default value is false. */
  sortLeftToRight?: boolean;
  /** Indicates whether sorting anything that looks like a number. */
  sortAsNumber?: boolean;
  /** Gets the key list of data sorter. */
  keys?: Array<DataSorterKey>;
}

export default class DataSorter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    caseSensitive: 'CaseSensitive',
    hasHeaders: 'HasHeaders',
    keyList: 'KeyList',
    sortLeftToRight: 'SortLeftToRight',
    sortAsNumber: 'SortAsNumber',
    keys: 'Keys',
  };
  declare caseSensitive?: boolean;
  declare hasHeaders?: boolean;
  declare keyList?: Array<SortKey>;
  declare sortLeftToRight?: boolean;
  declare sortAsNumber?: boolean;
  declare keys?: Array<DataSorterKey>;

  constructor(init: DataSorterInit = {}) {
    super();
    this.caseSensitive = init.caseSensitive;
    this.hasHeaders = init.hasHeaders;
    this.keyList = init.keyList;
    this.sortLeftToRight = init.sortLeftToRight;
    this.sortAsNumber = init.sortAsNumber;
    this.keys = init.keys;
  }
}
