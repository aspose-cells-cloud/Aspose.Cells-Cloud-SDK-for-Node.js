// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Trendline from './trendline.js';

/**
 * Trendlines
 *
 * Represents a collection of all the objects for the specified data series.
 */
export interface TrendlinesInit extends LinkElementInit {
  /** This property allows for a list of Trendline objects to be stored under the XmlElement "TrendLine". */
  trendlineList?: Array<Trendline>;
}

export default class Trendlines extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    trendlineList: 'TrendlineList',
  };
  declare trendlineList?: Array<Trendline>;

  constructor(init: TrendlinesInit = {}) {
    super(init);
    this.trendlineList = init.trendlineList;
  }
}
