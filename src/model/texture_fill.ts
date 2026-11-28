// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type LinkElement from './link_element.js';
import type PicFormatOption from './pic_format_option.js';
import type TilePicOption from './tile_pic_option.js';

/**
 * TextureFill
 *
 * Encapsulates the object that represents texture fill format
 */
export interface TextureFillInit {
  /** Gets and sets the texture type */
  type?: string;
  /** Returns or sets the degree of transparency of the area as a value from 0.0 (opaque) through 1.0 (clear). */
  transparency?: number;
  /** Gets and sets the picture format scale. */
  scale?: number;
  /** Gets or sets tile picture option. */
  tilePicOption?: TilePicOption;
  /** Gets or sets picture format option. */
  picFormatOption?: PicFormatOption;
  /** The class has a public property named "Image" of type LinkElement that can be accessed and set. */
  image?: LinkElement;
}

export default class TextureFill extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    type: 'Type',
    transparency: 'Transparency',
    scale: 'Scale',
    tilePicOption: 'TilePicOption',
    picFormatOption: 'PicFormatOption',
    image: 'Image',
  };
  declare type?: string;
  declare transparency?: number;
  declare scale?: number;
  declare tilePicOption?: TilePicOption;
  declare picFormatOption?: PicFormatOption;
  declare image?: LinkElement;

  constructor(init: TextureFillInit = {}) {
    super();
    this.type = init.type;
    this.transparency = init.transparency;
    this.scale = init.scale;
    this.tilePicOption = init.tilePicOption;
    this.picFormatOption = init.picFormatOption;
    this.image = init.image;
  }
}
