// Generated from aspose.cells.cloud.specification.json - do not edit.
import Line, { LineInit } from './line.js';
import type DataLabels from './data_labels.js';
import type LegendEntry from './legend_entry.js';
import type Link from './link.js';

/**
 * Trendline
 *
 * Represents a trendline in a chart.
 */
export interface TrendlineInit extends LineInit {
  /** The class has a property named "link" of type "Link" that can be accessed and modified. */
  link?: Link;
  /** Returns or sets the number of periods (or units on a scatter chart) that the trendline extends backward. The number of periods must be greater than or equal to zero. If the chart type is column ,the number of periods must be between 0 and 0.5 */
  backward?: number;
  /** Represents the DataLabels object for the specified series. */
  dataLabels?: DataLabels;
  /** Represents if the equation for the trendline is displayed on the chart (in the same data label as the R-squared value). Setting this property to True automatically turns on data labels. */
  displayEquation?: boolean;
  /** Represents if the R-squared value of the trendline is displayed on the chart (in the same data label as the equation). Setting this property to True automatically turns on data labels. */
  displayRSquared?: boolean;
  /** Returns or sets the number of periods (or units on a scatter chart) that the trendline extends forward. The number of periods must be greater than or equal to zero. */
  forward?: number;
  /** Returns or sets the point where the trendline crosses the value axis. */
  intercept?: number;
  /** Returns if Microsoft Excel automatically determines the name of the trendline. */
  isNameAuto?: boolean;
  /** Gets the legend entry according to this trendline */
  legendEntry?: LegendEntry;
  /** Returns the name of the trendline. */
  name?: string;
  /** Returns or sets the trendline order (an integer greater than 1) when the trendline type is Polynomial. The order must be between 2 and 6. */
  order?: number;
  /** Returns or sets the period for the moving-average trendline. */
  period?: number;
  /** Returns the trendline type. */
  type?: string;
}

export default class Trendline extends Line {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
    backward: 'Backward',
    dataLabels: 'DataLabels',
    displayEquation: 'DisplayEquation',
    displayRSquared: 'DisplayRSquared',
    forward: 'Forward',
    intercept: 'Intercept',
    isNameAuto: 'IsNameAuto',
    legendEntry: 'LegendEntry',
    name: 'Name',
    order: 'Order',
    period: 'Period',
    type: 'Type',
  };
  declare link?: Link;
  declare backward?: number;
  declare dataLabels?: DataLabels;
  declare displayEquation?: boolean;
  declare displayRSquared?: boolean;
  declare forward?: number;
  declare intercept?: number;
  declare isNameAuto?: boolean;
  declare legendEntry?: LegendEntry;
  declare name?: string;
  declare order?: number;
  declare period?: number;
  declare type?: string;

  constructor(init: TrendlineInit = {}) {
    super(init);
    this.link = init.link;
    this.backward = init.backward;
    this.dataLabels = init.dataLabels;
    this.displayEquation = init.displayEquation;
    this.displayRSquared = init.displayRSquared;
    this.forward = init.forward;
    this.intercept = init.intercept;
    this.isNameAuto = init.isNameAuto;
    this.legendEntry = init.legendEntry;
    this.name = init.name;
    this.order = init.order;
    this.period = init.period;
    this.type = init.type;
  }
}
