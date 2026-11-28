// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PivotItem
 *
 * Represents a item in a PivotField report.
 */
export interface PivotItemInit {
  /** Gets the index of the pivot item in cache field. */
  index?: number;
  /** Represents whether the specified item visible. */
  isHidden?: boolean;
  /** Gets the name */
  name?: string;
  /** Gets the value of the specified item. */
  value?: string;
}

export default class PivotItem extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    index: 'Index',
    isHidden: 'IsHidden',
    name: 'Name',
    value: 'Value',
  };
  declare index?: number;
  declare isHidden?: boolean;
  declare name?: string;
  declare value?: string;

  constructor(init: PivotItemInit = {}) {
    super();
    this.index = init.index;
    this.isHidden = init.isHidden;
    this.name = init.name;
    this.value = init.value;
  }
}
