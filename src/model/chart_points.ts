// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type ChartPoint from './chart_point.js';

/**
 * ChartPoints
 *
 * Represents a collection that contains all the points in one series.
 */
export interface ChartPointsInit extends LinkElementInit {
  /** This class has a property named ChartPointList of type List ChartPoint with an XmlElement attribute "ChartPoint". */
  chartPointList?: Array<ChartPoint>;
}

export default class ChartPoints extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartPointList: 'ChartPointList',
  };
  declare chartPointList?: Array<ChartPoint>;

  constructor(init: ChartPointsInit = {}) {
    super(init);
    this.chartPointList = init.chartPointList;
  }
}
