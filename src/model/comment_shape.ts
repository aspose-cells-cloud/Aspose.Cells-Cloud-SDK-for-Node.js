// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';
import type LinkElement from './link_element.js';

/**
 * CommentShape
 *
 * Represents the shape of the comment.
 */
export interface CommentShapeInit extends ShapeInit {
  /** Gets the comment object. */
  comment?: LinkElement;
  link?: Link;
}

export default class CommentShape extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    comment: 'Comment',
    link: 'link',
  };
  declare comment?: LinkElement;
  declare link?: Link;

  constructor(init: CommentShapeInit = {}) {
    super(init);
    this.comment = init.comment;
    this.link = init.link;
  }
}
