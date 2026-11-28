// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsColor from './cells_color.js';

/**
 * ColorFilter
 *
 * Color filter.
 */
export interface ColorFilterInit {
  /** Whether filter by the cell's fill color. */
  filterByFillColor?: boolean;
  /** A property "Pattern" of type string with a getter and setter is defined. */
  pattern?: string;
  color?: CellsColor;
  foregroundColorColor?: CellsColor;
  backgroundColor?: CellsColor;
}

export default class ColorFilter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    filterByFillColor: 'FilterByFillColor',
    pattern: 'Pattern',
    color: 'Color',
    foregroundColorColor: 'ForegroundColorColor',
    backgroundColor: 'BackgroundColor',
  };
  declare filterByFillColor?: boolean;
  declare pattern?: string;
  declare color?: CellsColor;
  declare foregroundColorColor?: CellsColor;
  declare backgroundColor?: CellsColor;

  constructor(init: ColorFilterInit = {}) {
    super();
    this.filterByFillColor = init.filterByFillColor;
    this.pattern = init.pattern;
    this.color = init.color;
    this.foregroundColorColor = init.foregroundColorColor;
    this.backgroundColor = init.backgroundColor;
  }
}
