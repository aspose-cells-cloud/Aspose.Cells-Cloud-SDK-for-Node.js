// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * TilePicOption
 *
 * Represents tile picture as texture.
 */
export interface TilePicOptionInit {
  /** Gets or sets the X offset for tiling picture. */
  offsetX?: number;
  /** Gets or sets the Y offset for tiling picture. */
  offsetY?: number;
  /** Gets or sets the X scale for tiling picture. */
  scaleX?: number;
  /** Gets or sets the Y scale for tiling picture. */
  scaleY?: number;
  /** Gets or sets the alignment for tiling. */
  alignmentType?: string;
  /** Gets or sets the mirror type for tiling. */
  mirrorType?: string;
}

export default class TilePicOption extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    offsetX: 'OffsetX',
    offsetY: 'OffsetY',
    scaleX: 'ScaleX',
    scaleY: 'ScaleY',
    alignmentType: 'AlignmentType',
    mirrorType: 'MirrorType',
  };
  declare offsetX?: number;
  declare offsetY?: number;
  declare scaleX?: number;
  declare scaleY?: number;
  declare alignmentType?: string;
  declare mirrorType?: string;

  constructor(init: TilePicOptionInit = {}) {
    super();
    this.offsetX = init.offsetX;
    this.offsetY = init.offsetY;
    this.scaleX = init.scaleX;
    this.scaleY = init.scaleY;
    this.alignmentType = init.alignmentType;
    this.mirrorType = init.mirrorType;
  }
}
