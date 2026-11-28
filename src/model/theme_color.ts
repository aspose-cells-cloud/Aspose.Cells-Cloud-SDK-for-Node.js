// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ThemeColor
 *
 * Represents a theme color.
 */
export interface ThemeColorInit {
  /** Gets and sets the theme type. */
  colorType?: string;
  /** Gets and sets the tint value. */
  tint?: number;
}

export default class ThemeColor extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    colorType: 'ColorType',
    tint: 'Tint',
  };
  declare colorType?: string;
  declare tint?: number;

  constructor(init: ThemeColorInit = {}) {
    super();
    this.colorType = init.colorType;
    this.tint = init.tint;
  }
}
