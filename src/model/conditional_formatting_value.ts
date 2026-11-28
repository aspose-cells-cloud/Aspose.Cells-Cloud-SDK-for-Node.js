// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ConditionalFormattingValue
 *
 * Describes the values of the interpolation points in a gradient scale, dataBar or iconSet.
 */
export interface ConditionalFormattingValueInit {
  /** Get or set the Greater Than Or Equal flag. Use only for icon sets, determines whether this threshold value uses the greater than or equal to operator. 'false' indicates 'greater than' is used instead of 'greater than or equal to'. Default value is true. */
  isGTE?: boolean;
  /** Get or set the type of this conditional formatting value object. Setting the type to FormatConditionValueType.Min or FormatConditionValueType.Max will auto set "Value" to null. */
  type?: string;
  /** Get or set the value of this conditional formatting value object. It should be used in conjunction with Type. */
  value?: Record<string, any>;
}

export default class ConditionalFormattingValue extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    isGTE: 'IsGTE',
    type: 'Type',
    value: 'Value',
  };
  declare isGTE?: boolean;
  declare type?: string;
  declare value?: Record<string, any>;

  constructor(init: ConditionalFormattingValueInit = {}) {
    super();
    this.isGTE = init.isGTE;
    this.type = init.type;
    this.value = init.value;
  }
}
