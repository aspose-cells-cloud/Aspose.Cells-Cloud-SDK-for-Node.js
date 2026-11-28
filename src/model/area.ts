// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type FillFormat from './fill_format.js';

/**
 * Area
 *
 * Encapsulates the object that represents an area format.
 */
export interface AreaInit {
  /** Gets or sets the background of the . */
  backgroundColor?: Color;
  /** Represents a object that contains fill formatting properties for the specified chart or shape. */
  fillFormat?: FillFormat;
  /** Gets or sets the foreground . */
  foregroundColor?: Color;
  /** This class has a property named "Format" of type string with both getter and setter methods. */
  format?: string;
  /** If the property is true and the value of chart point is a negative number, the foreground color and background color will be exchanged. */
  invertIfNegative?: boolean;
  /** Returns or sets the degree of transparency of the area as a value from 0.0 (opaque) through 1.0 (clear). */
  transparency?: number;
}

export default class Area extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    backgroundColor: 'BackgroundColor',
    fillFormat: 'FillFormat',
    foregroundColor: 'ForegroundColor',
    format: 'Format',
    invertIfNegative: 'InvertIfNegative',
    transparency: 'Transparency',
  };
  declare backgroundColor?: Color;
  declare fillFormat?: FillFormat;
  declare foregroundColor?: Color;
  declare format?: string;
  declare invertIfNegative?: boolean;
  declare transparency?: number;

  constructor(init: AreaInit = {}) {
    super();
    this.backgroundColor = init.backgroundColor;
    this.fillFormat = init.fillFormat;
    this.foregroundColor = init.foregroundColor;
    this.format = init.format;
    this.invertIfNegative = init.invertIfNegative;
    this.transparency = init.transparency;
  }
}
