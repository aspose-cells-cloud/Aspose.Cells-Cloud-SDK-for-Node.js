// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsColor from './cells_color.js';
import type Color from './color.js';

/**
 * SolidFill
 *
 * Encapsulates the object that represents solid fill format
 */
export interface SolidFillInit {
  /** Gets or sets the . */
  color?: Color;
  /** Gets and sets the object. */
  cellsColor?: CellsColor;
  /** Returns or sets the degree of transparency of the area as a value from 0.0 (opaque) through 1.0 (clear). */
  transparency?: number;
}

export default class SolidFill extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    color: 'Color',
    cellsColor: 'CellsColor',
    transparency: 'Transparency',
  };
  declare color?: Color;
  declare cellsColor?: CellsColor;
  declare transparency?: number;

  constructor(init: SolidFillInit = {}) {
    super();
    this.color = init.color;
    this.cellsColor = init.cellsColor;
    this.transparency = init.transparency;
  }
}
