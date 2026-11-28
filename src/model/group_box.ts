// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * GroupBox
 *
 * Encapsulates the object that represents a groupbox in a spreadsheet.
 */
export interface GroupBoxInit extends ShapeInit {
  /** Indicates whether the groupbox has shadow. */
  shadow?: boolean;
  link?: Link;
}

export default class GroupBox extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shadow: 'Shadow',
    link: 'link',
  };
  declare shadow?: boolean;
  declare link?: Link;

  constructor(init: GroupBoxInit = {}) {
    super(init);
    this.shadow = init.shadow;
    this.link = init.link;
  }
}
