// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsColor from './cells_color.js';

/**
 * ColorFilterRequest
 *
 * Indicates color filter request
 */
export interface ColorFilterRequestInit {
  /** Gets or sets the fill pattern type */
  pattern?: string;
  /** Foreground color */
  foregroundColor?: CellsColor;
  /** Background color */
  backgroundColor?: CellsColor;
}

export default class ColorFilterRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pattern: 'Pattern',
    foregroundColor: 'ForegroundColor',
    backgroundColor: 'BackgroundColor',
  };
  declare pattern?: string;
  declare foregroundColor?: CellsColor;
  declare backgroundColor?: CellsColor;

  constructor(init: ColorFilterRequestInit = {}) {
    super();
    this.pattern = init.pattern;
    this.foregroundColor = init.foregroundColor;
    this.backgroundColor = init.backgroundColor;
  }
}
