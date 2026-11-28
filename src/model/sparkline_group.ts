// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsColor from './cells_color.js';
import type Sparkline from './sparkline.js';

/**
 * SparklineGroup
 *
 * is organized into sparkline group. A SparklineGroup contains a variable number of sparkline items. A sparkline group specifies the type, display settings and axis settings for the sparklines.
 */
export interface SparklineGroupInit {
  /** Indicates whether to show data in hidden rows and columns. */
  displayHidden?: boolean;
  /** Gets and sets the color of the first point of data in the sparkline group. */
  firstPointColor?: CellsColor;
  /** Gets and sets the color of the highest points of data in the sparkline group. */
  highPointColor?: CellsColor;
  /** Gets and sets the color of the horizontal axis in the sparkline group. */
  horizontalAxisColor?: CellsColor;
  /** Represents the range that contains the date values for the sparkline data. */
  horizontalAxisDateRange?: string;
  /** Gets and sets the color of the last point of data in the sparkline group. */
  lastPointColor?: CellsColor;
  /** Gets and sets the line weight in each line sparkline in the sparkline group, in the unit of points. */
  lineWeight?: number;
  /** Gets and sets the color of the lowest points of data in the sparkline group. */
  lowPointColor?: CellsColor;
  /** Gets and sets the color of points in each line sparkline in the sparkline group. */
  markersColor?: CellsColor;
  /** Gets and sets the color of the negative values on the sparkline group. */
  negativePointsColor?: CellsColor;
  /** Indicates how to plot empty cells. */
  plotEmptyCellsType?: string;
  /** Indicates whether the plot data is right to left. */
  plotRightToLeft?: boolean;
  /** Gets and sets the preset style type of the sparkline group. */
  presetStyle?: string;
  /** Gets and sets the color of the sparklines in the sparkline group. */
  seriesColor?: CellsColor;
  /** Indicates whether to highlight the first point of data in the sparkline group. */
  showFirstPoint?: boolean;
  /** Indicates whether to highlight the highest points of data in the sparkline group. */
  showHighPoint?: boolean;
  /** Indicates whether to show the sparkline horizontal axis. The horizontal axis appears if the sparkline has data that crosses the zero axis. */
  showHorizontalAxis?: boolean;
  /** Indicates whether to highlight the last point of data in the sparkline group. */
  showLastPoint?: boolean;
  /** Indicates whether to highlight the lowest points of data in the sparkline group. */
  showLowPoint?: boolean;
  /** Indicates whether to highlight each point in each line sparkline in the sparkline group. */
  showMarkers?: boolean;
  /** Indicates whether to highlight the negative values on the sparkline group with a different color or marker. */
  showNegativePoints?: boolean;
  /** Gets the collection of object. */
  sparklineCollection?: Array<Sparkline>;
  /** Indicates the sparkline type of the sparkline group. */
  type?: string;
  /** Gets and sets the custom maximum value for the vertical axis. */
  verticalAxisMaxValue?: number;
  /** Represents the vertical axis maximum value type. */
  verticalAxisMaxValueType?: string;
  /** Gets and sets the custom minimum value for the vertical axis. */
  verticalAxisMinValue?: number;
  /** Represents the vertical axis minimum value type. */
  verticalAxisMinValueType?: string;
}

export default class SparklineGroup extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    displayHidden: 'DisplayHidden',
    firstPointColor: 'FirstPointColor',
    highPointColor: 'HighPointColor',
    horizontalAxisColor: 'HorizontalAxisColor',
    horizontalAxisDateRange: 'HorizontalAxisDateRange',
    lastPointColor: 'LastPointColor',
    lineWeight: 'LineWeight',
    lowPointColor: 'LowPointColor',
    markersColor: 'MarkersColor',
    negativePointsColor: 'NegativePointsColor',
    plotEmptyCellsType: 'PlotEmptyCellsType',
    plotRightToLeft: 'PlotRightToLeft',
    presetStyle: 'PresetStyle',
    seriesColor: 'SeriesColor',
    showFirstPoint: 'ShowFirstPoint',
    showHighPoint: 'ShowHighPoint',
    showHorizontalAxis: 'ShowHorizontalAxis',
    showLastPoint: 'ShowLastPoint',
    showLowPoint: 'ShowLowPoint',
    showMarkers: 'ShowMarkers',
    showNegativePoints: 'ShowNegativePoints',
    sparklineCollection: 'SparklineCollection',
    type: 'Type',
    verticalAxisMaxValue: 'VerticalAxisMaxValue',
    verticalAxisMaxValueType: 'VerticalAxisMaxValueType',
    verticalAxisMinValue: 'VerticalAxisMinValue',
    verticalAxisMinValueType: 'VerticalAxisMinValueType',
  };
  declare displayHidden?: boolean;
  declare firstPointColor?: CellsColor;
  declare highPointColor?: CellsColor;
  declare horizontalAxisColor?: CellsColor;
  declare horizontalAxisDateRange?: string;
  declare lastPointColor?: CellsColor;
  declare lineWeight?: number;
  declare lowPointColor?: CellsColor;
  declare markersColor?: CellsColor;
  declare negativePointsColor?: CellsColor;
  declare plotEmptyCellsType?: string;
  declare plotRightToLeft?: boolean;
  declare presetStyle?: string;
  declare seriesColor?: CellsColor;
  declare showFirstPoint?: boolean;
  declare showHighPoint?: boolean;
  declare showHorizontalAxis?: boolean;
  declare showLastPoint?: boolean;
  declare showLowPoint?: boolean;
  declare showMarkers?: boolean;
  declare showNegativePoints?: boolean;
  declare sparklineCollection?: Array<Sparkline>;
  declare type?: string;
  declare verticalAxisMaxValue?: number;
  declare verticalAxisMaxValueType?: string;
  declare verticalAxisMinValue?: number;
  declare verticalAxisMinValueType?: string;

  constructor(init: SparklineGroupInit = {}) {
    super();
    this.displayHidden = init.displayHidden;
    this.firstPointColor = init.firstPointColor;
    this.highPointColor = init.highPointColor;
    this.horizontalAxisColor = init.horizontalAxisColor;
    this.horizontalAxisDateRange = init.horizontalAxisDateRange;
    this.lastPointColor = init.lastPointColor;
    this.lineWeight = init.lineWeight;
    this.lowPointColor = init.lowPointColor;
    this.markersColor = init.markersColor;
    this.negativePointsColor = init.negativePointsColor;
    this.plotEmptyCellsType = init.plotEmptyCellsType;
    this.plotRightToLeft = init.plotRightToLeft;
    this.presetStyle = init.presetStyle;
    this.seriesColor = init.seriesColor;
    this.showFirstPoint = init.showFirstPoint;
    this.showHighPoint = init.showHighPoint;
    this.showHorizontalAxis = init.showHorizontalAxis;
    this.showLastPoint = init.showLastPoint;
    this.showLowPoint = init.showLowPoint;
    this.showMarkers = init.showMarkers;
    this.showNegativePoints = init.showNegativePoints;
    this.sparklineCollection = init.sparklineCollection;
    this.type = init.type;
    this.verticalAxisMaxValue = init.verticalAxisMaxValue;
    this.verticalAxisMaxValueType = init.verticalAxisMaxValueType;
    this.verticalAxisMinValue = init.verticalAxisMinValue;
    this.verticalAxisMinValueType = init.verticalAxisMinValueType;
  }
}
