// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Charts
 *
 * Encapsulates a collection of objects.
 */
export interface ChartsInit extends LinkElementInit {
  /** A property named ChartList of type List LinkElement that is publicly accessible with both read and write capabilities. */
  chartList?: Array<LinkElement>;
}

export default class Charts extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartList: 'ChartList',
  };
  declare chartList?: Array<LinkElement>;

  constructor(init: ChartsInit = {}) {
    super(init);
    this.chartList = init.chartList;
  }
}
