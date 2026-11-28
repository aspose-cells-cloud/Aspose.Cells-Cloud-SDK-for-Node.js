// Generated from aspose.cells.cloud.specification.json - do not edit.
import Font, { FontInit } from './font.js';
import type CellsColor from './cells_color.js';
import type FillFormat from './fill_format.js';
import type LineFormat from './line_format.js';
import type ShadowEffect from './shadow_effect.js';

/**
 * TextOptions
 *
 * Represents the text options.
 */
export interface TextOptionsInit extends FontInit {
  /** Represents fill format. */
  fill?: FillFormat;
  /** Represents kerning. */
  kerning?: number;
  /** Represents outline format. */
  outline?: LineFormat;
  /** Represents shadow effect. */
  shadow?: ShadowEffect;
  /** Represents spacing. */
  spacing?: number;
  /** Represents under line color. */
  underlineColor?: CellsColor;
}

export default class TextOptions extends Font {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fill: 'Fill',
    kerning: 'Kerning',
    outline: 'Outline',
    shadow: 'Shadow',
    spacing: 'Spacing',
    underlineColor: 'UnderlineColor',
  };
  declare fill?: FillFormat;
  declare kerning?: number;
  declare outline?: LineFormat;
  declare shadow?: ShadowEffect;
  declare spacing?: number;
  declare underlineColor?: CellsColor;

  constructor(init: TextOptionsInit = {}) {
    super(init);
    this.fill = init.fill;
    this.kerning = init.kerning;
    this.outline = init.outline;
    this.shadow = init.shadow;
    this.spacing = init.spacing;
    this.underlineColor = init.underlineColor;
  }
}
