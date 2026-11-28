// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';

/**
 * DataSorterKey
 *
 * Represents the key of the data sorter.
 */
export interface DataSorterKeyInit {
  /** Indicates the order of sorting. */
  order?: string;
  /** Gets the sorted column index(absolute position, column A is 0, B is 1, ...). */
  index?: number;
  /** Represents the type of sorting. */
  type?: string;
  /** Represents the icon set type. */
  iconSetType?: string;
  /** Represents the id of the icon set type. */
  iconId?: number;
  /** Gets the sorted color. */
  color?: Color;
}

export default class DataSorterKey extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    order: 'Order',
    index: 'Index',
    type: 'Type',
    iconSetType: 'IconSetType',
    iconId: 'IconId',
    color: 'Color',
  };
  declare order?: string;
  declare index?: number;
  declare type?: string;
  declare iconSetType?: string;
  declare iconId?: number;
  declare color?: Color;

  constructor(init: DataSorterKeyInit = {}) {
    super();
    this.order = init.order;
    this.index = init.index;
    this.type = init.type;
    this.iconSetType = init.iconSetType;
    this.iconId = init.iconId;
    this.color = init.color;
  }
}
