// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';

/**
 * NegativeBarFormat
 *
 * Represents the color settings of the data bars for negative values that are defined by a data bar conditional formating rule.
 */
export interface NegativeBarFormatInit {
  /** Gets or sets a FormatColor object that you can use to specify the border color for negative data bars. */
  borderColor?: Color;
  /** Gets whether to use the same border color as positive data bars. */
  borderColorType?: string;
  /** Gets or sets a FormatColor object that you can use to specify the fill color for negative data bars. */
  color?: Color;
  /** Gets or sets whether to use the same fill color as positive data bars. */
  colorType?: string;
}

export default class NegativeBarFormat extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    borderColor: 'BorderColor',
    borderColorType: 'BorderColorType',
    color: 'Color',
    colorType: 'ColorType',
  };
  declare borderColor?: Color;
  declare borderColorType?: string;
  declare color?: Color;
  declare colorType?: string;

  constructor(init: NegativeBarFormatInit = {}) {
    super();
    this.borderColor = init.borderColor;
    this.borderColorType = init.borderColorType;
    this.color = init.color;
    this.colorType = init.colorType;
  }
}
