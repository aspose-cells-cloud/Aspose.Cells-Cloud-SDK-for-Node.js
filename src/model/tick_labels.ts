// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Font from './font.js';

/**
 * TickLabels
 *
 * Represents the tick-mark labels associated with tick marks on a chart axis.
 */
export interface TickLabelsInit extends LinkElementInit {
  /** True if the text in the object changes font size when the object size changes. The default value is True. */
  autoScaleFont?: boolean;
  /** Gets and sets the display mode of the background */
  backgroundMode?: string;
  /** Returns a object that represents the font of the specified TickLabels object. */
  font?: Font;
  /** Represents the format number for the TickLabels object. */
  number?: number;
  /** Represents the format string for the TickLabels object. */
  numberFormat?: string;
  /** True if the number format is linked to the cells (so that the number format changes in the labels when it changes in the cells). */
  numberFormatLinked?: boolean;
  /** Gets and sets the distance of labels from the axis. */
  offset?: number;
  /** Represents text rotation angle in clockwise. */
  rotationAngle?: number;
  /** Represents text reading order. */
  textDirection?: string;
  /** Represents text reading order. */
  readingOrder?: string;
  /** Gets and sets the direction of text. */
  directionType?: string;
}

export default class TickLabels extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoScaleFont: 'AutoScaleFont',
    backgroundMode: 'BackgroundMode',
    font: 'Font',
    number: 'Number',
    numberFormat: 'NumberFormat',
    numberFormatLinked: 'NumberFormatLinked',
    offset: 'Offset',
    rotationAngle: 'RotationAngle',
    textDirection: 'TextDirection',
    readingOrder: 'ReadingOrder',
    directionType: 'DirectionType',
  };
  declare autoScaleFont?: boolean;
  declare backgroundMode?: string;
  declare font?: Font;
  declare number?: number;
  declare numberFormat?: string;
  declare numberFormatLinked?: boolean;
  declare offset?: number;
  declare rotationAngle?: number;
  declare textDirection?: string;
  declare readingOrder?: string;
  declare directionType?: string;

  constructor(init: TickLabelsInit = {}) {
    super(init);
    this.autoScaleFont = init.autoScaleFont;
    this.backgroundMode = init.backgroundMode;
    this.font = init.font;
    this.number = init.number;
    this.numberFormat = init.numberFormat;
    this.numberFormatLinked = init.numberFormatLinked;
    this.offset = init.offset;
    this.rotationAngle = init.rotationAngle;
    this.textDirection = init.textDirection;
    this.readingOrder = init.readingOrder;
    this.directionType = init.directionType;
  }
}
