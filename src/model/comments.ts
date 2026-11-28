// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Comments
 *
 * Encapsulates a collection of objects.
 */
export interface CommentsInit extends LinkElementInit {
  /** Property Summary: The CommentList property is annotated to be serialized as XML elements under the tag "comment" and holds a collection of LinkElement objects. */
  commentList?: Array<LinkElement>;
}

export default class Comments extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    commentList: 'CommentList',
  };
  declare commentList?: Array<LinkElement>;

  constructor(init: CommentsInit = {}) {
    super(init);
    this.commentList = init.commentList;
  }
}
