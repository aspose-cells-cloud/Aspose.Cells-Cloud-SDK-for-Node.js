// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * SingleValue
 *
 * Represents single value.
 */
export interface SingleValueInit {
  /** Represents value. */
  value?: string;
  /** Represents value type. */
  valueType?: string;
}

export default class SingleValue extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    value: 'Value',
    valueType: 'ValueType',
  };
  declare value?: string;
  declare valueType?: string;

  constructor(init: SingleValueInit = {}) {
    super();
    this.value = init.value;
    this.valueType = init.valueType;
  }
}
