// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';

/**
 * DataBarBorder
 *
 * Represents the border of the data bars specified by a conditional formatting rule.
 */
export interface DataBarBorderInit {
  /** Gets or sets the border's color of data bars specified by a conditional formatting rule. */
  color?: Color;
  /** Gets or sets the border's type of data bars specified by a conditional formatting rule. */
  type?: string;
}

export default class DataBarBorder extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    color: 'Color',
    type: 'Type',
  };
  declare color?: Color;
  declare type?: string;

  constructor(init: DataBarBorderInit = {}) {
    super();
    this.color = init.color;
    this.type = init.type;
  }
}
