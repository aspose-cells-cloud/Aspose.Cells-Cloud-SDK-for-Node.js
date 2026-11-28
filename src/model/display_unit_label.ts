// Generated from aspose.cells.cloud.specification.json - do not edit.
import ChartFrame, { ChartFrameInit } from './chart_frame.js';

/**
 * DisplayUnitLabel
 *
 * Represents the display unit label.
 */
export interface DisplayUnitLabelInit extends ChartFrameInit {
  /** A public property named "LinkedSource" with a string data type can be set and accessed. */
  linkedSource?: string;
  rotationAngle?: number;
  /** Gets or sets the text of display unit label. */
  text?: string;
  textHorizontalAlignment?: string;
  textVerticalAlignment?: string;
}

export default class DisplayUnitLabel extends ChartFrame {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    linkedSource: 'LinkedSource',
    rotationAngle: 'RotationAngle',
    text: 'Text',
    textHorizontalAlignment: 'TextHorizontalAlignment',
    textVerticalAlignment: 'TextVerticalAlignment',
  };
  declare linkedSource?: string;
  declare rotationAngle?: number;
  declare text?: string;
  declare textHorizontalAlignment?: string;
  declare textVerticalAlignment?: string;

  constructor(init: DisplayUnitLabelInit = {}) {
    super(init);
    this.linkedSource = init.linkedSource;
    this.rotationAngle = init.rotationAngle;
    this.text = init.text;
    this.textHorizontalAlignment = init.textHorizontalAlignment;
    this.textVerticalAlignment = init.textVerticalAlignment;
  }
}
