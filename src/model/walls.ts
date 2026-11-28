// Generated from aspose.cells.cloud.specification.json - do not edit.
import Floor, { FloorInit } from './floor.js';
import type Color from './color.js';
import type FillFormat from './fill_format.js';

/**
 * Walls
 *
 * Encapsulates the object that represents the walls of a 3-D chart.
 */
export interface WallsInit extends FloorInit {
  /** Gets the x coordinate of the left-bottom corner of Wall center in units of 1/4000 of chart's width after calls Chart.Calculate() method. */
  centerX?: number;
  /** Gets the y coordinate of the left-bottom corner of Wall center in units of 1/4000 of chart's height after calls Chart.Calculate() method. */
  centerY?: number;
  /** Gets the depth front to back in units of 1/4000 of chart's width after calls Chart.Calculate() method. */
  depth?: number;
  /** Gets the height of top to bottom in units of 1/4000 of chart's height after calls Chart.Calculate() method. */
  height?: number;
  /** Gets the width of left to right in units of 1/4000 of chart's width after calls Chart.Calculate() method. */
  width?: number;
  backgroundColor?: Color;
  fillFormat?: FillFormat;
  foregroundColor?: Color;
  format?: string;
  invertIfNegative?: boolean;
  transparency?: number;
}

export default class Walls extends Floor {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    centerX: 'CenterX',
    centerY: 'CenterY',
    depth: 'Depth',
    height: 'Height',
    width: 'Width',
    backgroundColor: 'BackgroundColor',
    fillFormat: 'FillFormat',
    foregroundColor: 'ForegroundColor',
    format: 'Format',
    invertIfNegative: 'InvertIfNegative',
    transparency: 'Transparency',
  };
  declare centerX?: number;
  declare centerY?: number;
  declare depth?: number;
  declare height?: number;
  declare width?: number;
  declare backgroundColor?: Color;
  declare fillFormat?: FillFormat;
  declare foregroundColor?: Color;
  declare format?: string;
  declare invertIfNegative?: boolean;
  declare transparency?: number;

  constructor(init: WallsInit = {}) {
    super(init);
    this.centerX = init.centerX;
    this.centerY = init.centerY;
    this.depth = init.depth;
    this.height = init.height;
    this.width = init.width;
    this.backgroundColor = init.backgroundColor;
    this.fillFormat = init.fillFormat;
    this.foregroundColor = init.foregroundColor;
    this.format = init.format;
    this.invertIfNegative = init.invertIfNegative;
    this.transparency = init.transparency;
  }
}
