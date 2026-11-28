// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Comment from './comment.js';

/**
 * CommentResponse
 *
 * Represents the Comment Response.
 */
export interface CommentResponseInit extends CellsCloudResponseInit {
  /** The class has a public property "Comment" of type "Comment" that can be accessed and modified. */
  comment?: Comment;
}

export default class CommentResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    comment: 'Comment',
  };
  declare comment?: Comment;

  constructor(init: CommentResponseInit = {}) {
    super(init);
    this.comment = init.comment;
  }
}
