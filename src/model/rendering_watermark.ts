// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type RenderingFont from './rendering_font.js';

/**
 * RenderingWatermark
 *
 * Watermark for rendering.
 */
export interface RenderingWatermarkInit {
  rotation?: number;
  scaleToPagePercent?: number;
  opacity?: number;
  isBackground?: boolean;
  text?: string;
  font?: RenderingFont;
  image?: Array<number>;
  hAlignment?: string;
  vAlignment?: string;
  offsetX?: number;
  offsetY?: number;
}

export default class RenderingWatermark extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    rotation: 'Rotation',
    scaleToPagePercent: 'ScaleToPagePercent',
    opacity: 'Opacity',
    isBackground: 'IsBackground',
    text: 'Text',
    font: 'Font',
    image: 'Image',
    hAlignment: 'HAlignment',
    vAlignment: 'VAlignment',
    offsetX: 'OffsetX',
    offsetY: 'OffsetY',
  };
  declare rotation?: number;
  declare scaleToPagePercent?: number;
  declare opacity?: number;
  declare isBackground?: boolean;
  declare text?: string;
  declare font?: RenderingFont;
  declare image?: Array<number>;
  declare hAlignment?: string;
  declare vAlignment?: string;
  declare offsetX?: number;
  declare offsetY?: number;

  constructor(init: RenderingWatermarkInit = {}) {
    super();
    this.rotation = init.rotation;
    this.scaleToPagePercent = init.scaleToPagePercent;
    this.opacity = init.opacity;
    this.isBackground = init.isBackground;
    this.text = init.text;
    this.font = init.font;
    this.image = init.image;
    this.hAlignment = init.hAlignment;
    this.vAlignment = init.vAlignment;
    this.offsetX = init.offsetX;
    this.offsetY = init.offsetY;
  }
}
