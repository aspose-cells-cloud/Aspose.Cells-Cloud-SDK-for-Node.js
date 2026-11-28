// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * SortKey
 *
 * Represents sort key.
 */
export interface SortKeyInit {
  /** Represents the key of sorting. */
  key?: number;
  /** Represents the order of sorting. */
  sortOrder?: string;
  /** This class includes a property named CustomList that is an array of strings with both getter and setter methods. */
  customList?: Array<string>;
  /** Indicates the order of sorting. */
  order?: string;
  /** Gets the sorted column index(absolute position, column A is 0, B is 1, ...). */
  index?: number;
  /** Represents the type of sorting. */
  type?: string;
}

export default class SortKey extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    key: 'Key',
    sortOrder: 'SortOrder',
    customList: 'CustomList',
    order: 'Order',
    index: 'Index',
    type: 'Type',
  };
  declare key?: number;
  declare sortOrder?: string;
  declare customList?: Array<string>;
  declare order?: string;
  declare index?: number;
  declare type?: string;

  constructor(init: SortKeyInit = {}) {
    super();
    this.key = init.key;
    this.sortOrder = init.sortOrder;
    this.customList = init.customList;
    this.order = init.order;
    this.index = init.index;
    this.type = init.type;
  }
}
