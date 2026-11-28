// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Color from './color.js';
import type Link from './link.js';

/**
 * Picture
 *
 * Encapsulates the object that represents a single picture in a spreadsheet.
 */
export interface PictureInit extends ShapeInit {
  /** Represents the of the border line of a picture. */
  borderLineColor?: Color;
  /** Gets or sets the weight of the border line of a picture in units of pt. */
  borderWeight?: number;
  /** Gets the original height of the picture. */
  originalHeight?: number;
  /** Gets the original width of the picture. */
  originalWidth?: number;
  /** This class has a property called "ImageFormat" that allows getting and setting a string value. */
  imageFormat?: string;
  /** Gets or sets the path and name of the source file for the linked image. */
  sourceFullName?: string;
  link?: Link;
}

export default class Picture extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    borderLineColor: 'BorderLineColor',
    borderWeight: 'BorderWeight',
    originalHeight: 'OriginalHeight',
    originalWidth: 'OriginalWidth',
    imageFormat: 'ImageFormat',
    sourceFullName: 'SourceFullName',
    link: 'link',
  };
  declare borderLineColor?: Color;
  declare borderWeight?: number;
  declare originalHeight?: number;
  declare originalWidth?: number;
  declare imageFormat?: string;
  declare sourceFullName?: string;
  declare link?: Link;

  constructor(init: PictureInit = {}) {
    super(init);
    this.borderLineColor = init.borderLineColor;
    this.borderWeight = init.borderWeight;
    this.originalHeight = init.originalHeight;
    this.originalWidth = init.originalWidth;
    this.imageFormat = init.imageFormat;
    this.sourceFullName = init.sourceFullName;
    this.link = init.link;
  }
}
