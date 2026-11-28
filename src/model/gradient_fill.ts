// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type GradientFillStop from './gradient_fill_stop.js';

/**
 * GradientFill
 *
 * Represents the gradient fill.
 */
export interface GradientFillInit {
  /** Gets the gradient fill type. */
  fillType?: string;
  /** Gets the gradient direction type. */
  directionType?: string;
  /** The angle of linear fill. */
  angle?: number;
  /** Represents the gradient stop collection. */
  gradientStops?: Array<GradientFillStop>;
}

export default class GradientFill extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fillType: 'FillType',
    directionType: 'DirectionType',
    angle: 'Angle',
    gradientStops: 'GradientStops',
  };
  declare fillType?: string;
  declare directionType?: string;
  declare angle?: number;
  declare gradientStops?: Array<GradientFillStop>;

  constructor(init: GradientFillInit = {}) {
    super();
    this.fillType = init.fillType;
    this.directionType = init.directionType;
    this.angle = init.angle;
    this.gradientStops = init.gradientStops;
  }
}
