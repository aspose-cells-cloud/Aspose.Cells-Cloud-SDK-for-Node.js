// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CommentShape from './comment_shape.js';

/**
 * CommentShapeResponse
 *
 * Represents the CommentShape Response.
 */
export interface CommentShapeResponseInit extends CellsCloudResponseInit {
  /** The class has a public property named Comment of type CommentShape that can be accessed and modified. */
  comment?: CommentShape;
}

export default class CommentShapeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    comment: 'Comment',
  };
  declare comment?: CommentShape;

  constructor(init: CommentShapeResponseInit = {}) {
    super(init);
    this.comment = init.comment;
  }
}
