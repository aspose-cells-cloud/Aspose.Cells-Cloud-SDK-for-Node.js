// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * TimePeriodFormatCondition
 *
 * Represents time period format condition.
 */
export interface TimePeriodFormatConditionInit {
  /** The applicable time period in a "date occurring…" conditional formatting rule. Valid only for type = timePeriod. The default value is TimePeriodType.Today */
  timePeriod?: string;
}

export default class TimePeriodFormatCondition extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    timePeriod: 'TimePeriod',
  };
  declare timePeriod?: string;

  constructor(init: TimePeriodFormatConditionInit = {}) {
    super();
    this.timePeriod = init.timePeriod;
  }
}
