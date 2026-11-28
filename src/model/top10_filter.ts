// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Top10Filter
 *
 * Represents the top 10 filter.
 */
export interface Top10FilterInit {
  /** An integer property named FieldIndex that can be accessed and modified. */
  fieldIndex?: number;
  criteria?: string;
  /** Indicates whether the items is percent. */
  isPercent?: boolean;
  /** Indicates whether it's top filter. */
  isTop?: boolean;
  /** Gets and sets the items of the filter. */
  items?: number;
}

export default class Top10Filter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fieldIndex: 'FieldIndex',
    criteria: 'Criteria',
    isPercent: 'IsPercent',
    isTop: 'IsTop',
    items: 'Items',
  };
  declare fieldIndex?: number;
  declare criteria?: string;
  declare isPercent?: boolean;
  declare isTop?: boolean;
  declare items?: number;

  constructor(init: Top10FilterInit = {}) {
    super();
    this.fieldIndex = init.fieldIndex;
    this.criteria = init.criteria;
    this.isPercent = init.isPercent;
    this.isTop = init.isTop;
    this.items = init.items;
  }
}
