// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Area from './area.js';
import type DisplayUnitLabel from './display_unit_label.js';
import type Line from './line.js';
import type TickLabels from './tick_labels.js';
import type Title from './title.js';

/**
 * Axis
 *
 * Encapsulates the object that represents an axis of chart.
 */
export interface AxisInit extends LinkElementInit {
  /** Gets the . */
  area?: Area;
  /** Represents if the value axis crosses the category axis between categories. */
  axisBetweenCategories?: boolean;
  /** Gets the appearance of an Axis. */
  axisLine?: Line;
  /** Represents the base unit scale for the category axis. */
  baseUnitScale?: string;
  /** Represents the category axis type. */
  categoryType?: string;
  /** Represents the point on the value axis where the category axis crosses it. */
  crossAt?: number;
  /** Represents the on the specified axis where the other axis crosses. */
  crossType?: string;
  /** Represents the unit label for the specified axis. */
  displayUnit?: string;
  /** Represents a unit label on an axis in the specified chart. Unit labels are useful for charting large values— for example, in the millions or billions. */
  displayUnitLabel?: DisplayUnitLabel;
  /** Indicates whether the labels shall be shown as multi level. */
  hasMultiLevelLabels?: boolean;
  /** Indicates whether the major unit of the axis is automatically assigned. */
  isAutomaticMajorUnit?: boolean;
  /** Indicates whether the max value is automatically assigned. */
  isAutomaticMaxValue?: boolean;
  /** Indicates whether the minor unit of the axis is automatically assigned. */
  isAutomaticMinorUnit?: boolean;
  /** Indicates whether the min value is automatically assigned. */
  isAutomaticMinValue?: boolean;
  /** Represents if the display unit label is shown on the specified axis. */
  isDisplayUnitLabelShown?: boolean;
  /** Represents if the value axis scale type is logarithmic or not. */
  isLogarithmic?: boolean;
  /** Represents if Microsoft Excel plots data points from last to first. */
  isPlotOrderReversed?: boolean;
  /** Represents if the axis is visible. */
  isVisible?: boolean;
  /** Represents the logarithmic base. Default value is 10.Only applies for Excel2007. */
  logBase?: number;
  /** Represents major gridlines on a chart axis. */
  majorGridLines?: Line;
  /** Represents the type of major tick mark for the specified axis. */
  majorTickMark?: string;
  /** Represents the major units for the axis. */
  majorUnit?: number;
  /** Represents the major unit scale for the category axis. */
  majorUnitScale?: string;
  /** Represents the maximum value on the value axis. */
  maxValue?: number;
  /** Represents minor gridlines on a chart axis. */
  minorGridLines?: Line;
  /** Represents the type of minor tick mark for the specified axis. */
  minorTickMark?: string;
  /** Represents the minor units for the axis. */
  minorUnit?: number;
  /** Represents the major unit scale for the category axis. */
  minorUnitScale?: string;
  /** Represents the minimum value on the value axis. */
  minValue?: number;
  /** Represents the position of tick-mark labels on the specified axis. */
  tickLabelPosition?: string;
  /** Returns a object that represents the tick-mark labels for the specified axis. */
  tickLabels?: TickLabels;
  /** Represents the number of categories or series between tick-mark labels. Applies only to category and series axes. */
  tickLabelSpacing?: number;
  /** Returns or sets the number of categories or series between tick marks. Applies only to category and series axes. */
  tickMarkSpacing?: number;
  /** Gets the axis' title. */
  title?: Title;
}

export default class Axis extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    area: 'Area',
    axisBetweenCategories: 'AxisBetweenCategories',
    axisLine: 'AxisLine',
    baseUnitScale: 'BaseUnitScale',
    categoryType: 'CategoryType',
    crossAt: 'CrossAt',
    crossType: 'CrossType',
    displayUnit: 'DisplayUnit',
    displayUnitLabel: 'DisplayUnitLabel',
    hasMultiLevelLabels: 'HasMultiLevelLabels',
    isAutomaticMajorUnit: 'IsAutomaticMajorUnit',
    isAutomaticMaxValue: 'IsAutomaticMaxValue',
    isAutomaticMinorUnit: 'IsAutomaticMinorUnit',
    isAutomaticMinValue: 'IsAutomaticMinValue',
    isDisplayUnitLabelShown: 'IsDisplayUnitLabelShown',
    isLogarithmic: 'IsLogarithmic',
    isPlotOrderReversed: 'IsPlotOrderReversed',
    isVisible: 'IsVisible',
    logBase: 'LogBase',
    majorGridLines: 'MajorGridLines',
    majorTickMark: 'MajorTickMark',
    majorUnit: 'MajorUnit',
    majorUnitScale: 'MajorUnitScale',
    maxValue: 'MaxValue',
    minorGridLines: 'MinorGridLines',
    minorTickMark: 'MinorTickMark',
    minorUnit: 'MinorUnit',
    minorUnitScale: 'MinorUnitScale',
    minValue: 'MinValue',
    tickLabelPosition: 'TickLabelPosition',
    tickLabels: 'TickLabels',
    tickLabelSpacing: 'TickLabelSpacing',
    tickMarkSpacing: 'TickMarkSpacing',
    title: 'Title',
  };
  declare area?: Area;
  declare axisBetweenCategories?: boolean;
  declare axisLine?: Line;
  declare baseUnitScale?: string;
  declare categoryType?: string;
  declare crossAt?: number;
  declare crossType?: string;
  declare displayUnit?: string;
  declare displayUnitLabel?: DisplayUnitLabel;
  declare hasMultiLevelLabels?: boolean;
  declare isAutomaticMajorUnit?: boolean;
  declare isAutomaticMaxValue?: boolean;
  declare isAutomaticMinorUnit?: boolean;
  declare isAutomaticMinValue?: boolean;
  declare isDisplayUnitLabelShown?: boolean;
  declare isLogarithmic?: boolean;
  declare isPlotOrderReversed?: boolean;
  declare isVisible?: boolean;
  declare logBase?: number;
  declare majorGridLines?: Line;
  declare majorTickMark?: string;
  declare majorUnit?: number;
  declare majorUnitScale?: string;
  declare maxValue?: number;
  declare minorGridLines?: Line;
  declare minorTickMark?: string;
  declare minorUnit?: number;
  declare minorUnitScale?: string;
  declare minValue?: number;
  declare tickLabelPosition?: string;
  declare tickLabels?: TickLabels;
  declare tickLabelSpacing?: number;
  declare tickMarkSpacing?: number;
  declare title?: Title;

  constructor(init: AxisInit = {}) {
    super(init);
    this.area = init.area;
    this.axisBetweenCategories = init.axisBetweenCategories;
    this.axisLine = init.axisLine;
    this.baseUnitScale = init.baseUnitScale;
    this.categoryType = init.categoryType;
    this.crossAt = init.crossAt;
    this.crossType = init.crossType;
    this.displayUnit = init.displayUnit;
    this.displayUnitLabel = init.displayUnitLabel;
    this.hasMultiLevelLabels = init.hasMultiLevelLabels;
    this.isAutomaticMajorUnit = init.isAutomaticMajorUnit;
    this.isAutomaticMaxValue = init.isAutomaticMaxValue;
    this.isAutomaticMinorUnit = init.isAutomaticMinorUnit;
    this.isAutomaticMinValue = init.isAutomaticMinValue;
    this.isDisplayUnitLabelShown = init.isDisplayUnitLabelShown;
    this.isLogarithmic = init.isLogarithmic;
    this.isPlotOrderReversed = init.isPlotOrderReversed;
    this.isVisible = init.isVisible;
    this.logBase = init.logBase;
    this.majorGridLines = init.majorGridLines;
    this.majorTickMark = init.majorTickMark;
    this.majorUnit = init.majorUnit;
    this.majorUnitScale = init.majorUnitScale;
    this.maxValue = init.maxValue;
    this.minorGridLines = init.minorGridLines;
    this.minorTickMark = init.minorTickMark;
    this.minorUnit = init.minorUnit;
    this.minorUnitScale = init.minorUnitScale;
    this.minValue = init.minValue;
    this.tickLabelPosition = init.tickLabelPosition;
    this.tickLabels = init.tickLabels;
    this.tickLabelSpacing = init.tickLabelSpacing;
    this.tickMarkSpacing = init.tickMarkSpacing;
    this.title = init.title;
  }
}
