// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsColor from './cells_color.js';

/**
 * ShadowEffect
 *
 * This class specifies the shadow effect of the chart element or shape.
 */
export interface ShadowEffectInit {
  /** Gets and sets the lighting angle. Range from 0 to 359.9 degrees. */
  angle?: number;
  /** Gets and sets the blur of the shadow. Range from 0 to 100 points. */
  blur?: number;
  /** Gets and sets the color of the shadow. */
  color?: CellsColor;
  /** Gets and sets the distance of the shadow. Range from 0 to 200 points. */
  distance?: number;
  /** Gets and sets the preset shadow type of the shadow. */
  presetType?: string;
  /** Gets and sets the size of the shadow. Range from 0 to 2.0. Meaningless in inner shadow. */
  size?: number;
  /** Gets and sets the degree of transparency of the shadow. Range from 0.0 (opaque) to 1.0 (clear). */
  transparency?: number;
}

export default class ShadowEffect extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    angle: 'Angle',
    blur: 'Blur',
    color: 'Color',
    distance: 'Distance',
    presetType: 'PresetType',
    size: 'Size',
    transparency: 'Transparency',
  };
  declare angle?: number;
  declare blur?: number;
  declare color?: CellsColor;
  declare distance?: number;
  declare presetType?: string;
  declare size?: number;
  declare transparency?: number;

  constructor(init: ShadowEffectInit = {}) {
    super();
    this.angle = init.angle;
    this.blur = init.blur;
    this.color = init.color;
    this.distance = init.distance;
    this.presetType = init.presetType;
    this.size = init.size;
    this.transparency = init.transparency;
  }
}
