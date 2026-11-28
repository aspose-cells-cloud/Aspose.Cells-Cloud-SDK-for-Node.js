// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type ConditionalFormattingValue from './conditional_formatting_value.js';
import type DataBarBorder from './data_bar_border.js';
import type NegativeBarFormat from './negative_bar_format.js';

/**
 * DataBar
 *
 * Describe the DataBar conditional formatting rule. This conditional formatting rule displays a gradated data bar in the range of cells.
 */
export interface DataBarInit {
  /** Gets the color of the axis for cells with conditional formatting as data bars. */
  axisColor?: Color;
  /** Gets or sets the position of the axis of the data bars specified by a conditional formatting rule. */
  axisPosition?: string;
  /** Gets an object that specifies the border of a data bar. */
  barBorder?: DataBarBorder;
  /** Gets or sets how a data bar is filled with color. */
  barFillType?: string;
  /** Get or set this DataBar's Color. */
  color?: Color;
  /** Gets or sets the direction the databar is displayed. */
  direction?: string;
  /** Get or set this DataBar's max value object. Cannot set null or CFValueObject with type FormatConditionValueType.Min to it. */
  maxCfvo?: ConditionalFormattingValue;
  /** Represents the max length of data bar . */
  maxLength?: number;
  /** Get or set this DataBar's min value object. Cannot set null or CFValueObject with type FormatConditionValueType.Max to it. */
  minCfvo?: ConditionalFormattingValue;
  /** Represents the min length of data bar . */
  minLength?: number;
  /** Gets the NegativeBarFormat object associated with a data bar conditional formatting rule. */
  negativeBarFormat?: NegativeBarFormat;
  /** Get or set the flag indicating whether to show the values of the cells on which this data bar is applied. Default value is true. */
  showValue?: boolean;
}

export default class DataBar extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    axisColor: 'AxisColor',
    axisPosition: 'AxisPosition',
    barBorder: 'BarBorder',
    barFillType: 'BarFillType',
    color: 'Color',
    direction: 'Direction',
    maxCfvo: 'MaxCfvo',
    maxLength: 'MaxLength',
    minCfvo: 'MinCfvo',
    minLength: 'MinLength',
    negativeBarFormat: 'NegativeBarFormat',
    showValue: 'ShowValue',
  };
  declare axisColor?: Color;
  declare axisPosition?: string;
  declare barBorder?: DataBarBorder;
  declare barFillType?: string;
  declare color?: Color;
  declare direction?: string;
  declare maxCfvo?: ConditionalFormattingValue;
  declare maxLength?: number;
  declare minCfvo?: ConditionalFormattingValue;
  declare minLength?: number;
  declare negativeBarFormat?: NegativeBarFormat;
  declare showValue?: boolean;

  constructor(init: DataBarInit = {}) {
    super();
    this.axisColor = init.axisColor;
    this.axisPosition = init.axisPosition;
    this.barBorder = init.barBorder;
    this.barFillType = init.barFillType;
    this.color = init.color;
    this.direction = init.direction;
    this.maxCfvo = init.maxCfvo;
    this.maxLength = init.maxLength;
    this.minCfvo = init.minCfvo;
    this.minLength = init.minLength;
    this.negativeBarFormat = init.negativeBarFormat;
    this.showValue = init.showValue;
  }
}
