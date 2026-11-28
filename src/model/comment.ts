// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Comment
 *
 * Encapsulates the object that represents a cell comment.
 */
export interface CommentInit extends LinkElementInit {
  /** Property: CellName attribute with XmlElement tag in the class. */
  cellName?: string;
  /** Gets and sets Name of the original comment author */
  author?: string;
  /** Gets and sets the html string which contains data and some formats in this comment. */
  htmlNote?: string;
  /** Represents the content of comment. */
  note?: string;
  /** Indicates if size of comment is adjusted automatically according to its content. */
  autoSize?: boolean;
  /** Represents if the comment is visible or not. */
  isVisible?: boolean;
  /** Represents the width of the comment, in unit of pixels. */
  width?: number;
  /** Represents the Height of the comment, in unit of pixels. */
  height?: number;
  /** Gets and sets the text horizontal alignment type of the comment. */
  textHorizontalAlignment?: string;
  /** Gets and sets the text orientation type of the comment. */
  textOrientationType?: string;
  /** Gets and sets the text vertical alignment type of the comment. */
  textVerticalAlignment?: string;
}

export default class Comment extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    cellName: 'CellName',
    author: 'Author',
    htmlNote: 'HtmlNote',
    note: 'Note',
    autoSize: 'AutoSize',
    isVisible: 'IsVisible',
    width: 'Width',
    height: 'Height',
    textHorizontalAlignment: 'TextHorizontalAlignment',
    textOrientationType: 'TextOrientationType',
    textVerticalAlignment: 'TextVerticalAlignment',
  };
  declare cellName?: string;
  declare author?: string;
  declare htmlNote?: string;
  declare note?: string;
  declare autoSize?: boolean;
  declare isVisible?: boolean;
  declare width?: number;
  declare height?: number;
  declare textHorizontalAlignment?: string;
  declare textOrientationType?: string;
  declare textVerticalAlignment?: string;

  constructor(init: CommentInit = {}) {
    super(init);
    this.cellName = init.cellName;
    this.author = init.author;
    this.htmlNote = init.htmlNote;
    this.note = init.note;
    this.autoSize = init.autoSize;
    this.isVisible = init.isVisible;
    this.width = init.width;
    this.height = init.height;
    this.textHorizontalAlignment = init.textHorizontalAlignment;
    this.textOrientationType = init.textOrientationType;
    this.textVerticalAlignment = init.textVerticalAlignment;
  }
}
