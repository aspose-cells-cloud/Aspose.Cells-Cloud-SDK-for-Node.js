// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type ThemeColor from './theme_color.js';

/**
 * CellsColor
 *
 * Represents all types of color.
 */
export interface CellsColorInit {
  /** Gets and sets the RGB color. */
  color?: Color;
  /** Gets and sets the color index in the color palette. Only applies of indexed color. */
  colorIndex?: number;
  /** Gets and set the color which should apply to cell or shape. */
  isShapeColor?: boolean;
  /** Set the tint of the shape color */
  tint?: number;
  /** Gets and sets the color from a 32-bit ARGB value. */
  argb?: number;
  /** Gets the theme color. Only applies for theme color type. */
  themeColor?: ThemeColor;
  /** The color type. */
  type?: string;
  /** Gets and sets transparency as a value from 0.0 (opaque) through 1.0 (clear). */
  transparency?: number;
}

export default class CellsColor extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    color: 'Color',
    colorIndex: 'ColorIndex',
    isShapeColor: 'IsShapeColor',
    tint: 'tint',
    argb: 'Argb',
    themeColor: 'ThemeColor',
    type: 'Type',
    transparency: 'Transparency',
  };
  declare color?: Color;
  declare colorIndex?: number;
  declare isShapeColor?: boolean;
  declare tint?: number;
  declare argb?: number;
  declare themeColor?: ThemeColor;
  declare type?: string;
  declare transparency?: number;

  constructor(init: CellsColorInit = {}) {
    super();
    this.color = init.color;
    this.colorIndex = init.colorIndex;
    this.isShapeColor = init.isShapeColor;
    this.tint = init.tint;
    this.argb = init.argb;
    this.themeColor = init.themeColor;
    this.type = init.type;
    this.transparency = init.transparency;
  }
}
