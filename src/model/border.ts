// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type ThemeColor from './theme_color.js';

/**
 * Border
 *
 * Encapsulates the object that represents the cell border.
 */
export interface BorderInit {
  /** Gets or sets the cell border type. */
  lineStyle?: string;
  /** Gets or sets the of the border. */
  color?: Color;
  /** This class has a property called "BorderType" of type string that can be both get and set. */
  borderType?: string;
  /** Gets and sets the theme color of the border. */
  themeColor?: ThemeColor;
  /** Gets and sets the color with a 32-bit ARGB value. */
  argbColor?: number;
}

export default class Border extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    lineStyle: 'LineStyle',
    color: 'Color',
    borderType: 'BorderType',
    themeColor: 'ThemeColor',
    argbColor: 'ArgbColor',
  };
  declare lineStyle?: string;
  declare color?: Color;
  declare borderType?: string;
  declare themeColor?: ThemeColor;
  declare argbColor?: number;

  constructor(init: BorderInit = {}) {
    super();
    this.lineStyle = init.lineStyle;
    this.color = init.color;
    this.borderType = init.borderType;
    this.themeColor = init.themeColor;
    this.argbColor = init.argbColor;
  }
}
