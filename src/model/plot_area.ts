// Generated from aspose.cells.cloud.specification.json - do not edit.
import ChartFrame, { ChartFrameInit } from './chart_frame.js';

/**
 * PlotArea
 *
 * Encapsulates the object that represents the plot area in a chart.
 */
export interface PlotAreaInit extends ChartFrameInit {
  /** Gets or sets the height of plot area in units of 1/4000 of the chart area. */
  innerHeight?: number;
  /** Gets or sets the width of plot area in units of 1/4000 of the chart area. */
  innerWidth?: number;
  /** Gets or gets the x coordinate of the upper top corner of plot area in units of 1/4000 of the chart area. */
  innerX?: number;
  /** Gets or gets the x coordinate of the upper top corner of plot area in units of 1/4000 of the chart area. */
  innerY?: number;
}

export default class PlotArea extends ChartFrame {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    innerHeight: 'InnerHeight',
    innerWidth: 'InnerWidth',
    innerX: 'InnerX',
    innerY: 'InnerY',
  };
  declare innerHeight?: number;
  declare innerWidth?: number;
  declare innerX?: number;
  declare innerY?: number;

  constructor(init: PlotAreaInit = {}) {
    super(init);
    this.innerHeight = init.innerHeight;
    this.innerWidth = init.innerWidth;
    this.innerX = init.innerX;
    this.innerY = init.innerY;
  }
}
