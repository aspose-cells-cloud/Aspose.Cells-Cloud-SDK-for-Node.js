// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsColor from './cells_color.js';
import type Color from './color.js';

/**
 * PatternFill
 *
 * Encapsulates the object that represents pattern fill format
 */
export interface PatternFillInit {
  /** Gets or sets the fill pattern type */
  pattern?: string;
  /** Gets and sets the foreground object. */
  backgroundCellsColor?: CellsColor;
  /** Gets and sets the foreground object. */
  foregroundCellsColor?: CellsColor;
  /** Gets or sets the foreground . */
  foregroundColor?: Color;
  /** Gets or sets the background of the . */
  backgroundColor?: Color;
  /** Gets or sets the transparency of background color. */
  backTransparency?: number;
  /** Gets or sets the transparency of foreground color. */
  foreTransparency?: number;
}

export default class PatternFill extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pattern: 'Pattern',
    backgroundCellsColor: 'BackgroundCellsColor',
    foregroundCellsColor: 'ForegroundCellsColor',
    foregroundColor: 'ForegroundColor',
    backgroundColor: 'BackgroundColor',
    backTransparency: 'BackTransparency',
    foreTransparency: 'ForeTransparency',
  };
  declare pattern?: string;
  declare backgroundCellsColor?: CellsColor;
  declare foregroundCellsColor?: CellsColor;
  declare foregroundColor?: Color;
  declare backgroundColor?: Color;
  declare backTransparency?: number;
  declare foreTransparency?: number;

  constructor(init: PatternFillInit = {}) {
    super();
    this.pattern = init.pattern;
    this.backgroundCellsColor = init.backgroundCellsColor;
    this.foregroundCellsColor = init.foregroundCellsColor;
    this.foregroundColor = init.foregroundColor;
    this.backgroundColor = init.backgroundColor;
    this.backTransparency = init.backTransparency;
    this.foreTransparency = init.foreTransparency;
  }
}
