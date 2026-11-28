// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Axis from './axis.js';
import type ChartArea from './chart_area.js';
import type ChartDataTable from './chart_data_table.js';
import type Floor from './floor.js';
import type Legend from './legend.js';
import type PlotArea from './plot_area.js';
import type SeriesItems from './series_items.js';
import type Walls from './walls.js';

/**
 * Chart
 *
 * Encapsulates the object that represents a single Excel chart.
 */
export interface ChartInit extends LinkElementInit {
  /** True if Microsoft Excel scales a 3-D chart so that it's closer in size to the equivalent 2-D chart. The RightAngleAxes property must be True. */
  autoScaling?: boolean;
  /** Returns a object that represents the back wall of a 3-D chart. */
  backWall?: Walls;
  /** Gets the chart's X axis. */
  categoryAxis?: Axis;
  /** Gets the chart area in the worksheet. */
  chartArea?: ChartArea;
  /** Represents the chart data table. */
  chartDataTable?: ChartDataTable;
  /** Represents the chartShape; */
  chartObject?: LinkElement;
  /** Represents the depth of a 3-D chart as a percentage of the chart width (between 20 and 2000 percent). */
  depthPercent?: number;
  /** Represents the elevation of the 3-D chart view, in degrees. */
  elevation?: number;
  /** Gets or sets the angle of the first pie-chart or doughnut-chart slice, in degrees (clockwise from vertical). Applies only to pie, 3-D pie, and doughnut charts, 0 to 360. */
  firstSliceAngle?: number;
  /** Returns a object that represents the walls of a 3-D chart. */
  floor?: Floor;
  /** Gets or sets the distance between the data series in a 3-D chart, as a percentage of the marker width. The value of this property must be between 0 and 500. */
  gapDepth?: number;
  /** Returns or sets the space between bar or column clusters, as a percentage of the bar or column width. The value of this property must be between 0 and 500. */
  gapWidth?: number;
  /** Returns or sets the height of a 3-D chart as a percentage of the chart width (between 5 and 500 percent). */
  heightPercent?: number;
  /** Indicates whether hide the pivot chart field buttons only when the chart is PivotChart. */
  hidePivotFieldButtons?: boolean;
  /** Indicates whether the chart is a 3d chart. */
  is3D?: boolean;
  /** Gets or sets a value indicating whether the chart area is rectangular cornered. Default is true. */
  isRectangularCornered?: boolean;
  /** Gets the chart legend. */
  legend?: Legend;
  /** Represents chart name. */
  name?: string;
  /** Gets a collection representing the data series in the chart. */
  nSeries?: SeriesItems;
  /** Represents the page setup description in this chart. */
  pageSetup?: LinkElement;
  /** Returns or sets the perspective for the 3-D chart view. Must be between 0 and 100. This property is ignored if the RightAngleAxes property is True. */
  perspective?: number;
  /** The source is the data of the pivotTable. If PivotSource is not empty ,the chart is PivotChart. */
  pivotSource?: string;
  /** Represents the way the chart is attached to the cells below it. */
  placement?: string;
  /** Gets the chart's plot area which includes axis tick labels. */
  plotArea?: PlotArea;
  /** Gets and sets how to plot the empty cells. */
  plotEmptyCellsType?: string;
  /** Indicates whether only plot visible cells. */
  plotVisibleCells?: boolean;
  /** Gets and sets the printed chart size. */
  printSize?: string;
  /** True if the chart axes are at right angles. Applies only for 3-D charts(except Column3D and 3-D Pie Charts). */
  rightAngleAxes?: boolean;
  /** Represents the rotation of the 3-D chart view (the rotation of the plot area around the z-axis, in degrees). */
  rotationAngle?: number;
  /** Gets the chart's second X axis. */
  secondCategoryAxis?: LinkElement;
  /** Gets the chart's second Y axis. */
  secondValueAxis?: LinkElement;
  /** Gets the chart's series axis. */
  seriesAxis?: LinkElement;
  /** Returns all drawing shapes in this chart. */
  shapes?: LinkElement;
  /** Gets or sets a value indicating whether the chart displays a data table. */
  showDataTable?: boolean;
  /** Gets or sets a value indicating whether the chart legend will be displayed. Default is true. */
  showLegend?: boolean;
  /** Returns a object that represents the side wall of a 3-D chart. */
  sideWall?: LinkElement;
  /** True if Microsoft Excel resizes the chart to match the size of the chart sheet window. */
  sizeWithWindow?: boolean;
  /** Gets and sets the builtin style. */
  style?: number;
  /** Represents chart title. */
  title?: LinkElement;
  /** Represents chart type. */
  type?: string;
  /** Gets the chart's Y axis. */
  valueAxis?: Axis;
  /** Returns a object that represents the walls of a 3-D chart. */
  walls?: LinkElement;
  /** True if gridlines are drawn two-dimensionally on a 3-D chart. */
  wallsAndGridlines2D?: boolean;
}

export default class Chart extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoScaling: 'AutoScaling',
    backWall: 'BackWall',
    categoryAxis: 'CategoryAxis',
    chartArea: 'ChartArea',
    chartDataTable: 'ChartDataTable',
    chartObject: 'ChartObject',
    depthPercent: 'DepthPercent',
    elevation: 'Elevation',
    firstSliceAngle: 'FirstSliceAngle',
    floor: 'Floor',
    gapDepth: 'GapDepth',
    gapWidth: 'GapWidth',
    heightPercent: 'HeightPercent',
    hidePivotFieldButtons: 'HidePivotFieldButtons',
    is3D: 'Is3D',
    isRectangularCornered: 'IsRectangularCornered',
    legend: 'Legend',
    name: 'Name',
    nSeries: 'NSeries',
    pageSetup: 'PageSetup',
    perspective: 'Perspective',
    pivotSource: 'PivotSource',
    placement: 'Placement',
    plotArea: 'PlotArea',
    plotEmptyCellsType: 'PlotEmptyCellsType',
    plotVisibleCells: 'PlotVisibleCells',
    printSize: 'PrintSize',
    rightAngleAxes: 'RightAngleAxes',
    rotationAngle: 'RotationAngle',
    secondCategoryAxis: 'SecondCategoryAxis',
    secondValueAxis: 'SecondValueAxis',
    seriesAxis: 'SeriesAxis',
    shapes: 'Shapes',
    showDataTable: 'ShowDataTable',
    showLegend: 'ShowLegend',
    sideWall: 'SideWall',
    sizeWithWindow: 'SizeWithWindow',
    style: 'Style',
    title: 'Title',
    type: 'Type',
    valueAxis: 'ValueAxis',
    walls: 'Walls',
    wallsAndGridlines2D: 'WallsAndGridlines2D',
  };
  declare autoScaling?: boolean;
  declare backWall?: Walls;
  declare categoryAxis?: Axis;
  declare chartArea?: ChartArea;
  declare chartDataTable?: ChartDataTable;
  declare chartObject?: LinkElement;
  declare depthPercent?: number;
  declare elevation?: number;
  declare firstSliceAngle?: number;
  declare floor?: Floor;
  declare gapDepth?: number;
  declare gapWidth?: number;
  declare heightPercent?: number;
  declare hidePivotFieldButtons?: boolean;
  declare is3D?: boolean;
  declare isRectangularCornered?: boolean;
  declare legend?: Legend;
  declare name?: string;
  declare nSeries?: SeriesItems;
  declare pageSetup?: LinkElement;
  declare perspective?: number;
  declare pivotSource?: string;
  declare placement?: string;
  declare plotArea?: PlotArea;
  declare plotEmptyCellsType?: string;
  declare plotVisibleCells?: boolean;
  declare printSize?: string;
  declare rightAngleAxes?: boolean;
  declare rotationAngle?: number;
  declare secondCategoryAxis?: LinkElement;
  declare secondValueAxis?: LinkElement;
  declare seriesAxis?: LinkElement;
  declare shapes?: LinkElement;
  declare showDataTable?: boolean;
  declare showLegend?: boolean;
  declare sideWall?: LinkElement;
  declare sizeWithWindow?: boolean;
  declare style?: number;
  declare title?: LinkElement;
  declare type?: string;
  declare valueAxis?: Axis;
  declare walls?: LinkElement;
  declare wallsAndGridlines2D?: boolean;

  constructor(init: ChartInit = {}) {
    super(init);
    this.autoScaling = init.autoScaling;
    this.backWall = init.backWall;
    this.categoryAxis = init.categoryAxis;
    this.chartArea = init.chartArea;
    this.chartDataTable = init.chartDataTable;
    this.chartObject = init.chartObject;
    this.depthPercent = init.depthPercent;
    this.elevation = init.elevation;
    this.firstSliceAngle = init.firstSliceAngle;
    this.floor = init.floor;
    this.gapDepth = init.gapDepth;
    this.gapWidth = init.gapWidth;
    this.heightPercent = init.heightPercent;
    this.hidePivotFieldButtons = init.hidePivotFieldButtons;
    this.is3D = init.is3D;
    this.isRectangularCornered = init.isRectangularCornered;
    this.legend = init.legend;
    this.name = init.name;
    this.nSeries = init.nSeries;
    this.pageSetup = init.pageSetup;
    this.perspective = init.perspective;
    this.pivotSource = init.pivotSource;
    this.placement = init.placement;
    this.plotArea = init.plotArea;
    this.plotEmptyCellsType = init.plotEmptyCellsType;
    this.plotVisibleCells = init.plotVisibleCells;
    this.printSize = init.printSize;
    this.rightAngleAxes = init.rightAngleAxes;
    this.rotationAngle = init.rotationAngle;
    this.secondCategoryAxis = init.secondCategoryAxis;
    this.secondValueAxis = init.secondValueAxis;
    this.seriesAxis = init.seriesAxis;
    this.shapes = init.shapes;
    this.showDataTable = init.showDataTable;
    this.showLegend = init.showLegend;
    this.sideWall = init.sideWall;
    this.sizeWithWindow = init.sizeWithWindow;
    this.style = init.style;
    this.title = init.title;
    this.type = init.type;
    this.valueAxis = init.valueAxis;
    this.walls = init.walls;
    this.wallsAndGridlines2D = init.wallsAndGridlines2D;
  }
}
