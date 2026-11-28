// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DataItem
 *
 * Represents data item.
 */
export interface DataItemInit {
  /** Represents data item type. */
  dataItemType?: string;
  /** Represents data item value. */
  value?: string;
}

export default class DataItem extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataItemType: 'DataItemType',
    value: 'Value',
  };
  declare dataItemType?: string;
  declare value?: string;

  constructor(init: DataItemInit = {}) {
    super();
    this.dataItemType = init.dataItemType;
    this.value = init.value;
  }
}
