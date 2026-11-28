// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type GradientFill from './gradient_fill.js';
import type PatternFill from './pattern_fill.js';
import type SolidFill from './solid_fill.js';
import type TextureFill from './texture_fill.js';

/**
 * FillFormat
 *
 * Encapsulates the object that represents fill formatting for a shape.
 */
export interface FillFormatInit {
  /** Gets and sets the fill type. */
  type?: string;
  /** Gets object. */
  solidFill?: SolidFill;
  /** Gets object. */
  patternFill?: PatternFill;
  /** Gets object. */
  textureFill?: TextureFill;
  /** Gets object. */
  gradientFill?: GradientFill;
  /** Gets and sets the picture image data. */
  imageData?: string;
}

export default class FillFormat extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    type: 'Type',
    solidFill: 'SolidFill',
    patternFill: 'PatternFill',
    textureFill: 'TextureFill',
    gradientFill: 'GradientFill',
    imageData: 'ImageData',
  };
  declare type?: string;
  declare solidFill?: SolidFill;
  declare patternFill?: PatternFill;
  declare textureFill?: TextureFill;
  declare gradientFill?: GradientFill;
  declare imageData?: string;

  constructor(init: FillFormatInit = {}) {
    super();
    this.type = init.type;
    this.solidFill = init.solidFill;
    this.patternFill = init.patternFill;
    this.textureFill = init.textureFill;
    this.gradientFill = init.gradientFill;
    this.imageData = init.imageData;
  }
}
