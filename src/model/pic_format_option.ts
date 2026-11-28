// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PicFormatOption
 *
 * Represents picture format option
 */
export interface PicFormatOptionInit {
  /** Gets or sets the picture fill type. */
  type?: string;
  /** Gets or sets how many the picture stack and scale with. */
  scale?: number;
  /** Gets or sets the left offset for stretching picture. */
  left?: number;
  /** Gets or sets the right offset for stretching picture. */
  right?: number;
  /** Gets or sets the top offset for stretching picture. */
  top?: number;
  /** Gets or sets the bottom offset for stretching picture. */
  bottom?: number;
}

export default class PicFormatOption extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    type: 'Type',
    scale: 'Scale',
    left: 'Left',
    right: 'Right',
    top: 'Top',
    bottom: 'Bottom',
  };
  declare type?: string;
  declare scale?: number;
  declare left?: number;
  declare right?: number;
  declare top?: number;
  declare bottom?: number;

  constructor(init: PicFormatOptionInit = {}) {
    super();
    this.type = init.type;
    this.scale = init.scale;
    this.left = init.left;
    this.right = init.right;
    this.top = init.top;
    this.bottom = init.bottom;
  }
}
