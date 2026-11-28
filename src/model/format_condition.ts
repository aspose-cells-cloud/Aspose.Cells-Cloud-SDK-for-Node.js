// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type AboveAverage from './above_average.js';
import type ColorScale from './color_scale.js';
import type DataBar from './data_bar.js';
import type IconSet from './icon_set.js';
import type Style from './style.js';
import type Top10 from './top10.js';

/**
 * FormatCondition
 *
 * Represents conditional formatting condition.
 */
export interface FormatConditionInit extends LinkElementInit {
  /** The priority of this conditional formatting rule. This value is used to determine which format should be evaluated and rendered. Lower numeric values are higher priority than higher numeric values, where '1' is the highest priority. */
  priority?: number;
  /** Gets and sets whether the conditional format Type. */
  type?: string;
  /** True, no rules with lower priority may be applied over this rule, when this rule evaluates to true. Only applies for Excel 2007; */
  stopIfTrue?: boolean;
  /** Get the conditional formatting's "AboveAverage" instance. The default instance's rule highlights cells that are above the average for all values in the range. Valid only for type = AboveAverage. */
  aboveAverage?: AboveAverage;
  /** Get the conditional formatting's "ColorScale" instance. The default instance is a "green-yellow-red" 3ColorScale . Valid only for type = ColorScale. */
  colorScale?: ColorScale;
  /** Get the conditional formatting's "DataBar" instance. The default instance's color is blue. Valid only for type is DataBar. */
  dataBar?: DataBar;
  /** Gets and sets the value or expression associated with conditional formatting. */
  formula1?: string;
  /** Gets and sets the value or expression associated with conditional formatting. */
  formula2?: string;
  /** Get the conditional formatting's "IconSet" instance. The default instance's IconSetType is TrafficLights31. Valid only for type = IconSet. */
  iconSet?: IconSet;
  /** Gets and sets the conditional format operator type. */
  operator?: string;
  /** Gets or setts style of conditional formatted cell ranges. */
  style?: Style;
  /** The text value in a "text contains" conditional formatting rule. Valid only for type = containsText, notContainsText, beginsWith and endsWith. The default value is null. */
  text?: string;
  /** The applicable time period in a "date occurring…" conditional formatting rule. Valid only for type = timePeriod. The default value is TimePeriodType.Today. */
  timePeriod?: string;
  /** Get the conditional formatting's "Top10" instance. The default instance's rule highlights cells whose values fall in the top 10 bracket. Valid only for type is Top10. */
  top10?: Top10;
}

export default class FormatCondition extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    priority: 'Priority',
    type: 'Type',
    stopIfTrue: 'StopIfTrue',
    aboveAverage: 'AboveAverage',
    colorScale: 'ColorScale',
    dataBar: 'DataBar',
    formula1: 'Formula1',
    formula2: 'Formula2',
    iconSet: 'IconSet',
    operator: 'Operator',
    style: 'Style',
    text: 'Text',
    timePeriod: 'TimePeriod',
    top10: 'Top10',
  };
  declare priority?: number;
  declare type?: string;
  declare stopIfTrue?: boolean;
  declare aboveAverage?: AboveAverage;
  declare colorScale?: ColorScale;
  declare dataBar?: DataBar;
  declare formula1?: string;
  declare formula2?: string;
  declare iconSet?: IconSet;
  declare operator?: string;
  declare style?: Style;
  declare text?: string;
  declare timePeriod?: string;
  declare top10?: Top10;

  constructor(init: FormatConditionInit = {}) {
    super(init);
    this.priority = init.priority;
    this.type = init.type;
    this.stopIfTrue = init.stopIfTrue;
    this.aboveAverage = init.aboveAverage;
    this.colorScale = init.colorScale;
    this.dataBar = init.dataBar;
    this.formula1 = init.formula1;
    this.formula2 = init.formula2;
    this.iconSet = init.iconSet;
    this.operator = init.operator;
    this.style = init.style;
    this.text = init.text;
    this.timePeriod = init.timePeriod;
    this.top10 = init.top10;
  }
}
