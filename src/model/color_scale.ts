// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type ConditionalFormattingValue from './conditional_formatting_value.js';

/**
 * ColorScale
 *
 * Describe the ColorScale conditional formatting rule. This conditional formatting rule creates a gradated color scale on the cells.
 */
export interface ColorScaleInit {
  /** Get or set this ColorScale's max value object. Cannot set null or CFValueObject with type FormatConditionValueType.Min to it. */
  maxCfvo?: ConditionalFormattingValue;
  /** Get or set the gradient color for the maximum value in the range. */
  maxColor?: Color;
  /** Get or set this ColorScale's mid value object. Cannot set CFValueObject with type FormatConditionValueType.Max or FormatConditionValueType.Min to it. */
  midCfvo?: ConditionalFormattingValue;
  /** Get or set the gradient color for the middle value in the range. */
  midColor?: Color;
  /** Get or set this ColorScale's min value object. Cannot set null or CFValueObject with type FormatConditionValueType.Max to it. */
  minCfvo?: ConditionalFormattingValue;
  /** Get or set the gradient color for the minimum value in the range. */
  minColor?: Color;
}

export default class ColorScale extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    maxCfvo: 'MaxCfvo',
    maxColor: 'MaxColor',
    midCfvo: 'MidCfvo',
    midColor: 'MidColor',
    minCfvo: 'MinCfvo',
    minColor: 'MinColor',
  };
  declare maxCfvo?: ConditionalFormattingValue;
  declare maxColor?: Color;
  declare midCfvo?: ConditionalFormattingValue;
  declare midColor?: Color;
  declare minCfvo?: ConditionalFormattingValue;
  declare minColor?: Color;

  constructor(init: ColorScaleInit = {}) {
    super();
    this.maxCfvo = init.maxCfvo;
    this.maxColor = init.maxColor;
    this.midCfvo = init.midCfvo;
    this.midColor = init.midColor;
    this.minCfvo = init.minCfvo;
    this.minColor = init.minColor;
  }
}
