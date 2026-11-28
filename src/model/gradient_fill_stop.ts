// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';

/**
 * GradientFillStop
 *
 * Class summary: Understanding the various features and tools available in Adobe Illustrator to create dynamic and professional vector graphics, including shapes, text, brushes, gradients, and layers.
 */
export interface GradientFillStopInit {
  /** Color property of type DTO.Color that has a getter and a setter. */
  color?: Color;
  position?: number;
  transparency?: number;
}

export default class GradientFillStop extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    color: 'Color',
    position: 'Position',
    transparency: 'Transparency',
  };
  declare color?: Color;
  declare position?: number;
  declare transparency?: number;

  constructor(init: GradientFillStopInit = {}) {
    super();
    this.color = init.color;
    this.position = init.position;
    this.transparency = init.transparency;
  }
}
