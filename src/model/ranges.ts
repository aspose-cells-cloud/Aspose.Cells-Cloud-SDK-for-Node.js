// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Range from './range.js';

/**
 * Ranges
 *
 * Encapsulates a collection of objects.
 */
export interface RangesInit {
  /** Property Summary: Contains a list of ranges specified by the XmlElement "Range". */
  rangeList?: Array<Range>;
}

export default class Ranges extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    rangeList: 'RangeList',
  };
  declare rangeList?: Array<Range>;

  constructor(init: RangesInit = {}) {
    super();
    this.rangeList = init.rangeList;
  }
}
