// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Range from './range.js';
import type Style from './style.js';

/**
 * RangeSetStyleRequest
 *
 * Indicates range set style request.
 */
export interface RangeSetStyleRequestInit {
  /** Encapsulates the object that represents a range of cells within a spreadsheet. */
  range?: Range;
  /** Represents display style of excel document,such as font,color,alignment,border,etc. */
  style?: Style;
}

export default class RangeSetStyleRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    range: 'Range',
    style: 'Style',
  };
  declare range?: Range;
  declare style?: Style;

  constructor(init: RangeSetStyleRequestInit = {}) {
    super();
    this.range = init.range;
    this.style = init.style;
  }
}
