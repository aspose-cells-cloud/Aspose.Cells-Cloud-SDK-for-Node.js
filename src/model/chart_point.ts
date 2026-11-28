// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Area from './area.js';
import type DataLabels from './data_labels.js';
import type Line from './line.js';
import type Marker from './marker.js';

/**
 * ChartPoint
 *
 * Represents a single point in a series in a chart.
 */
export interface ChartPointInit extends LinkElementInit {
  /** Gets the area. */
  area?: Area;
  /** Gets the border. */
  border?: Line;
  /** Returns a DataLabels object that represents the data label associated with the point. */
  dataLabels?: DataLabels;
  /** The distance of an open pie slice from the center of the pie chart is expressed as a percentage of the pie diameter. */
  explosion?: number;
  /** Gets the marker. */
  marker?: Marker;
  /** True if the chartpoint has a shadow. */
  shadow?: boolean;
  /** Gets or sets the X value of the chart point. */
  xValue?: Record<string, any>;
  /** Gets or sets the Y value of the chart point. */
  yValue?: Record<string, any>;
  /** Gets or sets a value indicates whether this data points is in the second pie or bar on a pie of pie or bar of pie chart. */
  isInSecondaryPlot?: boolean;
}

export default class ChartPoint extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    area: 'Area',
    border: 'Border',
    dataLabels: 'DataLabels',
    explosion: 'Explosion',
    marker: 'Marker',
    shadow: 'Shadow',
    xValue: 'XValue',
    yValue: 'YValue',
    isInSecondaryPlot: 'IsInSecondaryPlot',
  };
  declare area?: Area;
  declare border?: Line;
  declare dataLabels?: DataLabels;
  declare explosion?: number;
  declare marker?: Marker;
  declare shadow?: boolean;
  declare xValue?: Record<string, any>;
  declare yValue?: Record<string, any>;
  declare isInSecondaryPlot?: boolean;

  constructor(init: ChartPointInit = {}) {
    super(init);
    this.area = init.area;
    this.border = init.border;
    this.dataLabels = init.dataLabels;
    this.explosion = init.explosion;
    this.marker = init.marker;
    this.shadow = init.shadow;
    this.xValue = init.xValue;
    this.yValue = init.yValue;
    this.isInSecondaryPlot = init.isInSecondaryPlot;
  }
}
