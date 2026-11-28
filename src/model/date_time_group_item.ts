// Generated from aspose.cells.cloud.specification.json - do not edit.
import MultipleFilter, { MultipleFilterInit } from './multiple_filter.js';

/**
 * DateTimeGroupItem
 *
 * Represents the datetime's group setting.
 */
export interface DateTimeGroupItemInit extends MultipleFilterInit {
  /** Gets and sets the group type. */
  dateTimeGroupingType?: string;
  /** Gets and sets the day of the grouped date time. */
  day?: number;
  /** Gets and sets the hour of the grouped date time. */
  hour?: number;
  /** Gets and sets the minute of the grouped date time. */
  minute?: number;
  /** Gets and sets the month of the grouped date time. */
  month?: number;
  /** Gets and sets the second of the grouped date time. */
  second?: number;
  /** Gets and sets the year of the grouped date time. */
  year?: number;
}

export default class DateTimeGroupItem extends MultipleFilter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dateTimeGroupingType: 'DateTimeGroupingType',
    day: 'Day',
    hour: 'Hour',
    minute: 'Minute',
    month: 'Month',
    second: 'Second',
    year: 'Year',
  };
  declare dateTimeGroupingType?: string;
  declare day?: number;
  declare hour?: number;
  declare minute?: number;
  declare month?: number;
  declare second?: number;
  declare year?: number;

  constructor(init: DateTimeGroupItemInit = {}) {
    super(init);
    this.dateTimeGroupingType = init.dateTimeGroupingType;
    this.day = init.day;
    this.hour = init.hour;
    this.minute = init.minute;
    this.month = init.month;
    this.second = init.second;
    this.year = init.year;
  }
}
