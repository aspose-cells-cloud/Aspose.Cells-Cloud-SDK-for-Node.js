// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Comments from './comments.js';

/**
 * CommentsResponse
 *
 * Represents the Comments Response.
 */
export interface CommentsResponseInit extends CellsCloudResponseInit {
  /** Property Summary: "The Comments property represents an XML element named 'comments' within the class." */
  comments?: Comments;
}

export default class CommentsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    comments: 'Comments',
  };
  declare comments?: Comments;

  constructor(init: CommentsResponseInit = {}) {
    super(init);
    this.comments = init.comments;
  }
}
