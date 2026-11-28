// Generated from aspose.cells.cloud.specification.json - do not edit.
import ChartFrame, { ChartFrameInit } from './chart_frame.js';
import type LinkElement from './link_element.js';

/**
 * Legend
 *
 * Encapsulates the object that represents the chart legend.
 */
export interface LegendInit extends ChartFrameInit {
  /** Gets or sets the legend position type. */
  position?: string;
  /** Gets a collection of all the LegendEntry objects in the specified chart legend. Setting the legend entries of the surface chart is not supported. So it will return null if the chart type is surface chart type. */
  legendEntries?: LinkElement;
}

export default class Legend extends ChartFrame {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    position: 'Position',
    legendEntries: 'LegendEntries',
  };
  declare position?: string;
  declare legendEntries?: LinkElement;

  constructor(init: LegendInit = {}) {
    super(init);
    this.position = init.position;
    this.legendEntries = init.legendEntries;
  }
}
