// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * TextWaterMarkerRequest
 *
 * Indicates text water marker request.
 */
export interface TextWaterMarkerRequestInit {
  /** A property named Text of type string that can be accessed and modified. */
  text?: string;
  /** Indicates font name. */
  fontName?: string;
  /** Indicates font size. */
  fontSize?: number;
  /** Indicates image height. */
  height?: number;
  /** Indicates image width. */
  width?: number;
  imageAdaptOption?: string;
}

export default class TextWaterMarkerRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    text: 'Text',
    fontName: 'FontName',
    fontSize: 'FontSize',
    height: 'Height',
    width: 'Width',
    imageAdaptOption: 'ImageAdaptOption',
  };
  declare text?: string;
  declare fontName?: string;
  declare fontSize?: number;
  declare height?: number;
  declare width?: number;
  declare imageAdaptOption?: string;

  constructor(init: TextWaterMarkerRequestInit = {}) {
    super();
    this.text = init.text;
    this.fontName = init.fontName;
    this.fontSize = init.fontSize;
    this.height = init.height;
    this.width = init.width;
    this.imageAdaptOption = init.imageAdaptOption;
  }
}
