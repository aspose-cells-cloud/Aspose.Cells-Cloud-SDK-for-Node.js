// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DynamicFilter
 *
 * Represents the dynamic filter.
 */
export interface DynamicFilterInit {
  /** Gets and sets the dynamic filter type. */
  dynamicFilterType?: string;
  /** Gets and sets the dynamic filter max value. */
  maxValue?: Record<string, any>;
  /** Gets and sets the dynamic filter value. */
  value?: Record<string, any>;
}

export default class DynamicFilter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dynamicFilterType: 'DynamicFilterType',
    maxValue: 'MaxValue',
    value: 'Value',
  };
  declare dynamicFilterType?: string;
  declare maxValue?: Record<string, any>;
  declare value?: Record<string, any>;

  constructor(init: DynamicFilterInit = {}) {
    super();
    this.dynamicFilterType = init.dynamicFilterType;
    this.maxValue = init.maxValue;
    this.value = init.value;
  }
}
