// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Top10
 *
 * Describe the Top10 conditional formatting rule. This conditional formatting rule highlights cells whose values fall in the top N or bottom N bracket, as specified.
 */
export interface Top10Init {
  /** Get or set whether a "top/bottom n" rule is a "bottom n" rule. Default value is false. */
  isBottom?: boolean;
  /** Get or set whether a "top/bottom n" rule is a "top/bottom n percent" rule. Default value is false. */
  isPercent?: boolean;
  /** Get or set the value of "n" in a "top/bottom n" conditional formatting rule. If IsPercent is true, the value must between 0 and 100. Otherwise it must between 0 and 1000. Default value is 10. */
  rank?: number;
}

export default class Top10 extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    isBottom: 'IsBottom',
    isPercent: 'IsPercent',
    rank: 'Rank',
  };
  declare isBottom?: boolean;
  declare isPercent?: boolean;
  declare rank?: number;

  constructor(init: Top10Init = {}) {
    super();
    this.isBottom = init.isBottom;
    this.isPercent = init.isPercent;
    this.rank = init.rank;
  }
}
