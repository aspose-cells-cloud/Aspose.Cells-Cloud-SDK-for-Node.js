// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';

/**
 * Font
 *
 * Encapsulates the font object used in a spreadsheet.
 */
export interface FontInit {
  /** Gets or sets the of the font. */
  color?: Color;
  /** Gets and sets the double size of the font. */
  doubleSize?: number;
  /** Gets or sets a value indicating whether the font is bold. */
  isBold?: boolean;
  /** Gets or sets a value indicating whether the font is italic. */
  isItalic?: boolean;
  /** Gets or sets a value indicating whether the font is single strikeout. */
  isStrikeout?: boolean;
  /** Gets or sets a value indicating whether the font is subscript. */
  isSubscript?: boolean;
  /** Gets or sets a value indicating whether the font is super script. */
  isSuperscript?: boolean;
  /** Gets or sets the name of the . */
  name?: string;
  /** Gets or sets the size of the font. */
  size?: number;
  /** Gets or sets the font underline type. */
  underline?: string;
}

export default class Font extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    color: 'Color',
    doubleSize: 'DoubleSize',
    isBold: 'IsBold',
    isItalic: 'IsItalic',
    isStrikeout: 'IsStrikeout',
    isSubscript: 'IsSubscript',
    isSuperscript: 'IsSuperscript',
    name: 'Name',
    size: 'Size',
    underline: 'Underline',
  };
  declare color?: Color;
  declare doubleSize?: number;
  declare isBold?: boolean;
  declare isItalic?: boolean;
  declare isStrikeout?: boolean;
  declare isSubscript?: boolean;
  declare isSuperscript?: boolean;
  declare name?: string;
  declare size?: number;
  declare underline?: string;

  constructor(init: FontInit = {}) {
    super();
    this.color = init.color;
    this.doubleSize = init.doubleSize;
    this.isBold = init.isBold;
    this.isItalic = init.isItalic;
    this.isStrikeout = init.isStrikeout;
    this.isSubscript = init.isSubscript;
    this.isSuperscript = init.isSuperscript;
    this.name = init.name;
    this.size = init.size;
    this.underline = init.underline;
  }
}
