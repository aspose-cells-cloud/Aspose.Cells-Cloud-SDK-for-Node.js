// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Area from './area.js';
import type DataLabels from './data_labels.js';
import type DropBars from './drop_bars.js';
import type ErrorBar from './error_bar.js';
import type LegendEntry from './legend_entry.js';
import type Line from './line.js';
import type Marker from './marker.js';
import type Trendlines from './trendlines.js';

/**
 * Series
 *
 * Encapsulates the object that represents a single data series in a chart.
 */
export interface SeriesInit extends LinkElementInit {
  /** Represents the background area of Series object. */
  area?: Area;
  /** Gets or sets the 3D shape type used with the 3-D bar or column chart. */
  bar3DShapeType?: string;
  /** Represents border of Series object. */
  border?: Line;
  /** Gets or sets the scale factor for bubbles in the specified chart group. It can be an integer value from 0 (zero) to 300, corresponding to a percentage of the default size. Applies only to bubble charts. */
  bubbleScale?: number;
  /** Gets or sets the bubble sizes values of the chart series. */
  bubbleSizes?: string;
  /** Gets the number of the data values. */
  countOfDataValues?: number;
  /** Represents the DataLabels object for the specified ASeries. */
  dataLabels?: DataLabels;
  /** Gets the series's name that displays on the chart graph. */
  displayName?: string;
  /** Returns or sets the size of the hole in a doughnut chart group. The hole size is expressed as a percentage of the chart size, between 10 and 90 percent. */
  doughnutHoleSize?: number;
  /** Returns a object that represents the down bars on a line chart. Applies only to line charts. */
  downBars?: DropBars;
  /** Returns a object that represents the drop lines for a series on the line chart or area chart. Applies only to line chart or area charts. */
  dropLines?: Line;
  /** The distance of an open pie slice from the center of the pie chart is expressed as a percentage of the pie diameter. */
  explosion?: number;
  /** Gets or sets the angle of the first pie-chart or doughnut-chart slice, in degrees (clockwise from vertical). Applies only to pie, 3-D pie, and doughnut charts, 0 to 360. */
  firstSliceAngle?: number;
  /** Returns or sets the space between bar or column clusters, as a percentage of the bar or column width. The value of this property must be between 0 and 500. */
  gapWidth?: number;
  /** True if the series has a three-dimensional appearance. Applies only to bubble charts. */
  has3DEffect?: boolean;
  /** True if the chart has drop lines. Applies only to line chart or area charts. */
  hasDropLines?: boolean;
  /** True if the line chart has high-low lines. Applies only to line charts. */
  hasHiLoLines?: boolean;
  /** True if the series has leader lines. */
  hasLeaderLines?: boolean;
  /** True if a radar chart has category axis labels. Applies only to radar charts. */
  hasRadarAxisLabels?: boolean;
  /** True if a stacked column chart or bar chart has series lines or if a Pie of Pie chart or Bar of Pie chart has connector lines between the two sections. Applies only to stacked column charts, bar charts, Pie of Pie charts, or Bar of Pie charts. */
  hasSeriesLines?: boolean;
  /** True if a line chart has up and down bars. Applies only to line charts. */
  hasUpDownBars?: boolean;
  /** Returns a HiLoLines object that represents the high-low lines for a series on a line chart. Applies only to line charts. */
  hiLoLines?: Line;
  /** Indicates whether the threshold value is automatic. */
  isAutoSplit?: boolean;
  /** Represents if the color of points is varied. The chart must contain only one series. */
  isColorVaried?: boolean;
  /** Represents leader lines on a chart. Leader lines connect data labels to data points. This object isn’t a collection; there’s no object that represents a single leader line. */
  leaderLines?: Line;
  /** Gets the legend entry according to this series. */
  legendEntry?: LegendEntry;
  /** Gets the marker. */
  marker?: Marker;
  /** Gets or sets the name of the data series. */
  name?: string;
  /** Specifies how bars and columns are positioned. Can be a value between – 100 and 100. Applies only to 2-D bar and 2-D column charts. */
  overlap?: number;
  /** Indicates if this series is plotted on second value axis. */
  plotOnSecondAxis?: boolean;
  /** Gets the collection of points in a series in a chart. */
  points?: LinkElement;
  /** Returns or sets the size of the secondary section of either a pie of pie chart or a bar of pie chart, as a percentage of the size of the primary pie. Can be a value from 5 to 200. */
  secondPlotSize?: number;
  /** Returns a SeriesLines object that represents the series lines for a stacked bar chart or a stacked column chart. Applies only to stacked bar and stacked column charts. */
  seriesLines?: Line;
  /** True if the series has a shadow. */
  shadow?: boolean;
  /** True if negative bubbles are shown for the chart group. Valid only for bubble charts. */
  showNegativeBubbles?: boolean;
  /** Gets or sets what the bubble size represents on a bubble chart. */
  sizeRepresents?: string;
  /** Represents curve smoothing. True if curve smoothing is turned on for the line chart or scatter chart. Applies only to line and scatter connected by lines charts. */
  smooth?: boolean;
  /** Returns or sets a value that how to determine which data points are in the second pie or bar on a pie of pie or bar of pie chart. */
  splitType?: string;
  /** Returns or sets a value that shall be used to determine which data points are in the second pie or bar on a pie of pie or bar of pie chart. */
  splitValue?: number;
  /** Returns an object that represents a collection of all the trendlines for the series. */
  trendLines?: Trendlines;
  /** Gets or sets a data series' type. */
  type?: string;
  /** Returns an DropBars object that represents the up bars on a line chart. Applies only to line charts. */
  upBars?: DropBars;
  /** Represents the data of the chart series. */
  values?: string;
  /** Represents X direction error bar of the series. */
  xErrorBar?: ErrorBar;
  /** Represents the x values of the chart series. */
  xValues?: string;
  /** Represents Y direction error bar of the series. */
  yErrorBar?: ErrorBar;
}

export default class Series extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    area: 'Area',
    bar3DShapeType: 'Bar3DShapeType',
    border: 'Border',
    bubbleScale: 'BubbleScale',
    bubbleSizes: 'BubbleSizes',
    countOfDataValues: 'CountOfDataValues',
    dataLabels: 'DataLabels',
    displayName: 'DisplayName',
    doughnutHoleSize: 'DoughnutHoleSize',
    downBars: 'DownBars',
    dropLines: 'DropLines',
    explosion: 'Explosion',
    firstSliceAngle: 'FirstSliceAngle',
    gapWidth: 'GapWidth',
    has3DEffect: 'Has3DEffect',
    hasDropLines: 'HasDropLines',
    hasHiLoLines: 'HasHiLoLines',
    hasLeaderLines: 'HasLeaderLines',
    hasRadarAxisLabels: 'HasRadarAxisLabels',
    hasSeriesLines: 'HasSeriesLines',
    hasUpDownBars: 'HasUpDownBars',
    hiLoLines: 'HiLoLines',
    isAutoSplit: 'IsAutoSplit',
    isColorVaried: 'IsColorVaried',
    leaderLines: 'LeaderLines',
    legendEntry: 'LegendEntry',
    marker: 'Marker',
    name: 'Name',
    overlap: 'Overlap',
    plotOnSecondAxis: 'PlotOnSecondAxis',
    points: 'Points',
    secondPlotSize: 'SecondPlotSize',
    seriesLines: 'SeriesLines',
    shadow: 'Shadow',
    showNegativeBubbles: 'ShowNegativeBubbles',
    sizeRepresents: 'SizeRepresents',
    smooth: 'Smooth',
    splitType: 'SplitType',
    splitValue: 'SplitValue',
    trendLines: 'TrendLines',
    type: 'Type',
    upBars: 'UpBars',
    values: 'Values',
    xErrorBar: 'XErrorBar',
    xValues: 'XValues',
    yErrorBar: 'YErrorBar',
  };
  declare area?: Area;
  declare bar3DShapeType?: string;
  declare border?: Line;
  declare bubbleScale?: number;
  declare bubbleSizes?: string;
  declare countOfDataValues?: number;
  declare dataLabels?: DataLabels;
  declare displayName?: string;
  declare doughnutHoleSize?: number;
  declare downBars?: DropBars;
  declare dropLines?: Line;
  declare explosion?: number;
  declare firstSliceAngle?: number;
  declare gapWidth?: number;
  declare has3DEffect?: boolean;
  declare hasDropLines?: boolean;
  declare hasHiLoLines?: boolean;
  declare hasLeaderLines?: boolean;
  declare hasRadarAxisLabels?: boolean;
  declare hasSeriesLines?: boolean;
  declare hasUpDownBars?: boolean;
  declare hiLoLines?: Line;
  declare isAutoSplit?: boolean;
  declare isColorVaried?: boolean;
  declare leaderLines?: Line;
  declare legendEntry?: LegendEntry;
  declare marker?: Marker;
  declare name?: string;
  declare overlap?: number;
  declare plotOnSecondAxis?: boolean;
  declare points?: LinkElement;
  declare secondPlotSize?: number;
  declare seriesLines?: Line;
  declare shadow?: boolean;
  declare showNegativeBubbles?: boolean;
  declare sizeRepresents?: string;
  declare smooth?: boolean;
  declare splitType?: string;
  declare splitValue?: number;
  declare trendLines?: Trendlines;
  declare type?: string;
  declare upBars?: DropBars;
  declare values?: string;
  declare xErrorBar?: ErrorBar;
  declare xValues?: string;
  declare yErrorBar?: ErrorBar;

  constructor(init: SeriesInit = {}) {
    super(init);
    this.area = init.area;
    this.bar3DShapeType = init.bar3DShapeType;
    this.border = init.border;
    this.bubbleScale = init.bubbleScale;
    this.bubbleSizes = init.bubbleSizes;
    this.countOfDataValues = init.countOfDataValues;
    this.dataLabels = init.dataLabels;
    this.displayName = init.displayName;
    this.doughnutHoleSize = init.doughnutHoleSize;
    this.downBars = init.downBars;
    this.dropLines = init.dropLines;
    this.explosion = init.explosion;
    this.firstSliceAngle = init.firstSliceAngle;
    this.gapWidth = init.gapWidth;
    this.has3DEffect = init.has3DEffect;
    this.hasDropLines = init.hasDropLines;
    this.hasHiLoLines = init.hasHiLoLines;
    this.hasLeaderLines = init.hasLeaderLines;
    this.hasRadarAxisLabels = init.hasRadarAxisLabels;
    this.hasSeriesLines = init.hasSeriesLines;
    this.hasUpDownBars = init.hasUpDownBars;
    this.hiLoLines = init.hiLoLines;
    this.isAutoSplit = init.isAutoSplit;
    this.isColorVaried = init.isColorVaried;
    this.leaderLines = init.leaderLines;
    this.legendEntry = init.legendEntry;
    this.marker = init.marker;
    this.name = init.name;
    this.overlap = init.overlap;
    this.plotOnSecondAxis = init.plotOnSecondAxis;
    this.points = init.points;
    this.secondPlotSize = init.secondPlotSize;
    this.seriesLines = init.seriesLines;
    this.shadow = init.shadow;
    this.showNegativeBubbles = init.showNegativeBubbles;
    this.sizeRepresents = init.sizeRepresents;
    this.smooth = init.smooth;
    this.splitType = init.splitType;
    this.splitValue = init.splitValue;
    this.trendLines = init.trendLines;
    this.type = init.type;
    this.upBars = init.upBars;
    this.values = init.values;
    this.xErrorBar = init.xErrorBar;
    this.xValues = init.xValues;
    this.yErrorBar = init.yErrorBar;
  }
}
