// Generated from aspose.cells.cloud.specification.json - do not edit.
import ChartFrame, { ChartFrameInit } from './chart_frame.js';

/**
 * Title
 *
 * Encapsulates the object that represents the title of chart or axis.
 */
export interface TitleInit extends ChartFrameInit {
  /** Represents whether the title is visible. */
  isVisible?: boolean;
  /** A property named LinkedSource with both set and get accessors is defined. */
  linkedSource?: string;
  rotationAngle?: number;
  /** Gets or sets the text of display unit label. */
  text?: string;
  textDirection?: string;
  textHorizontalAlignment?: string;
  textVerticalAlignment?: string;
}

export default class Title extends ChartFrame {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    isVisible: 'IsVisible',
    linkedSource: 'LinkedSource',
    rotationAngle: 'RotationAngle',
    text: 'Text',
    textDirection: 'TextDirection',
    textHorizontalAlignment: 'TextHorizontalAlignment',
    textVerticalAlignment: 'TextVerticalAlignment',
  };
  declare isVisible?: boolean;
  declare linkedSource?: string;
  declare rotationAngle?: number;
  declare text?: string;
  declare textDirection?: string;
  declare textHorizontalAlignment?: string;
  declare textVerticalAlignment?: string;

  constructor(init: TitleInit = {}) {
    super(init);
    this.isVisible = init.isVisible;
    this.linkedSource = init.linkedSource;
    this.rotationAngle = init.rotationAngle;
    this.text = init.text;
    this.textDirection = init.textDirection;
    this.textHorizontalAlignment = init.textHorizontalAlignment;
    this.textVerticalAlignment = init.textVerticalAlignment;
  }
}
