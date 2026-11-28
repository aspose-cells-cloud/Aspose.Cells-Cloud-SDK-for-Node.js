// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Border from './border.js';
import type Color from './color.js';
import type Font from './font.js';
import type ThemeColor from './theme_color.js';

/**
 * Style
 *
 * Represents display style of excel document,such as font,color,alignment,border,etc. The Style object contains all style attributes (font, number format, alignment, and so on) as properties.
 */
export interface StyleInit {
  /** Gets a object. */
  font?: Font;
  /** Gets or sets the name of the style. */
  name?: string;
  /** Gets and sets the culture-dependent pattern string for number format. If no number format has been set for this object, null will be returned. If number format is builtin, the pattern string corresponding to the builtin number will be returned. */
  cultureCustom?: string;
  /** Represents the custom number format string of this style object. If the custom number format is not set(For example, the number format is builtin), "" will be returned. */
  custom?: string;
  /** Gets or sets a style's background color. */
  backgroundColor?: Color;
  /** Gets or sets a style's foreground color. */
  foregroundColor?: Color;
  /** Represents if the formula will be hidden when the worksheet is protected. */
  isFormulaHidden?: boolean;
  /** Indicates whether the number format is a date format. */
  isDateTime?: boolean;
  /** Gets or sets a value indicating whether the text within a cell is wrapped. */
  isTextWrapped?: boolean;
  /** Indicates whether the cell shading is a gradient pattern. */
  isGradient?: boolean;
  /** Gets or sets a value indicating whether a cell can be modified or not. */
  isLocked?: boolean;
  /** Indicates whether the number format is a percent format. */
  isPercent?: boolean;
  /** Represents if text automatically shrinks to fit in the available column width. */
  shrinkToFit?: boolean;
  /** Represents the indent level for the cell or range. Can only be an integer from 0 to 250. */
  indentLevel?: number;
  /** Gets or sets the display format of numbers and dates. The formatting patterns are different for different regions. */
  number?: number;
  /** Represents text rotation angle. */
  rotationAngle?: number;
  /** Gets or sets the cell background pattern type. */
  pattern?: string;
  /** Represents text reading order. */
  textDirection?: string;
  /** Gets or sets the vertical alignment type of the text in a cell. */
  verticalAlignment?: string;
  /** Gets or sets the horizontal alignment type of the text in a cell. */
  horizontalAlignment?: string;
  /** A public property named `BorderCollection` that is a list of `Border` objects. */
  borderCollection?: Array<Border>;
  /** Gets and sets the background theme color. */
  backgroundThemeColor?: ThemeColor;
  /** Gets and sets the foreground theme color. */
  foregroundThemeColor?: ThemeColor;
}

export default class Style extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    font: 'Font',
    name: 'Name',
    cultureCustom: 'CultureCustom',
    custom: 'Custom',
    backgroundColor: 'BackgroundColor',
    foregroundColor: 'ForegroundColor',
    isFormulaHidden: 'IsFormulaHidden',
    isDateTime: 'IsDateTime',
    isTextWrapped: 'IsTextWrapped',
    isGradient: 'IsGradient',
    isLocked: 'IsLocked',
    isPercent: 'IsPercent',
    shrinkToFit: 'ShrinkToFit',
    indentLevel: 'IndentLevel',
    number: 'Number',
    rotationAngle: 'RotationAngle',
    pattern: 'Pattern',
    textDirection: 'TextDirection',
    verticalAlignment: 'VerticalAlignment',
    horizontalAlignment: 'HorizontalAlignment',
    borderCollection: 'BorderCollection',
    backgroundThemeColor: 'BackgroundThemeColor',
    foregroundThemeColor: 'ForegroundThemeColor',
  };
  declare font?: Font;
  declare name?: string;
  declare cultureCustom?: string;
  declare custom?: string;
  declare backgroundColor?: Color;
  declare foregroundColor?: Color;
  declare isFormulaHidden?: boolean;
  declare isDateTime?: boolean;
  declare isTextWrapped?: boolean;
  declare isGradient?: boolean;
  declare isLocked?: boolean;
  declare isPercent?: boolean;
  declare shrinkToFit?: boolean;
  declare indentLevel?: number;
  declare number?: number;
  declare rotationAngle?: number;
  declare pattern?: string;
  declare textDirection?: string;
  declare verticalAlignment?: string;
  declare horizontalAlignment?: string;
  declare borderCollection?: Array<Border>;
  declare backgroundThemeColor?: ThemeColor;
  declare foregroundThemeColor?: ThemeColor;

  constructor(init: StyleInit = {}) {
    super();
    this.font = init.font;
    this.name = init.name;
    this.cultureCustom = init.cultureCustom;
    this.custom = init.custom;
    this.backgroundColor = init.backgroundColor;
    this.foregroundColor = init.foregroundColor;
    this.isFormulaHidden = init.isFormulaHidden;
    this.isDateTime = init.isDateTime;
    this.isTextWrapped = init.isTextWrapped;
    this.isGradient = init.isGradient;
    this.isLocked = init.isLocked;
    this.isPercent = init.isPercent;
    this.shrinkToFit = init.shrinkToFit;
    this.indentLevel = init.indentLevel;
    this.number = init.number;
    this.rotationAngle = init.rotationAngle;
    this.pattern = init.pattern;
    this.textDirection = init.textDirection;
    this.verticalAlignment = init.verticalAlignment;
    this.horizontalAlignment = init.horizontalAlignment;
    this.borderCollection = init.borderCollection;
    this.backgroundThemeColor = init.backgroundThemeColor;
    this.foregroundThemeColor = init.foregroundThemeColor;
  }
}
