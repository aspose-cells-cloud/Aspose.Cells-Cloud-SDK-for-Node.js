// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * LineShape
 *
 * Represents the line shape.
 */
export interface LineShapeInit extends ShapeInit {
  /** Gets and sets the begin arrow head length of the line. */
  beginArrowheadLength?: string;
  /** Gets and sets the begin arrow head style of the line. */
  beginArrowheadStyle?: string;
  /** Gets and sets the begin arrow head width of the line. */
  beginArrowheadWidth?: string;
  /** Gets and sets the end arrow head length of the line. */
  endArrowheadLength?: string;
  /** Gets and sets the end arrow head style of the line. */
  endArrowheadStyle?: string;
  /** Gets and sets the end arrow head width of the line. */
  endArrowheadWidth?: string;
  link?: Link;
}

export default class LineShape extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    beginArrowheadLength: 'BeginArrowheadLength',
    beginArrowheadStyle: 'BeginArrowheadStyle',
    beginArrowheadWidth: 'BeginArrowheadWidth',
    endArrowheadLength: 'EndArrowheadLength',
    endArrowheadStyle: 'EndArrowheadStyle',
    endArrowheadWidth: 'EndArrowheadWidth',
    link: 'link',
  };
  declare beginArrowheadLength?: string;
  declare beginArrowheadStyle?: string;
  declare beginArrowheadWidth?: string;
  declare endArrowheadLength?: string;
  declare endArrowheadStyle?: string;
  declare endArrowheadWidth?: string;
  declare link?: Link;

  constructor(init: LineShapeInit = {}) {
    super(init);
    this.beginArrowheadLength = init.beginArrowheadLength;
    this.beginArrowheadStyle = init.beginArrowheadStyle;
    this.beginArrowheadWidth = init.beginArrowheadWidth;
    this.endArrowheadLength = init.endArrowheadLength;
    this.endArrowheadStyle = init.endArrowheadStyle;
    this.endArrowheadWidth = init.endArrowheadWidth;
    this.link = init.link;
  }
}
