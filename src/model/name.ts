// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Name
 *
 * Represents a defined name for a range of cells.
 */
export interface NameInit extends LinkElementInit {
  /** Gets and sets the comment of the name. Only applies for Excel 2007. */
  comment?: string;
  /** Property Summary: WorksheetIndex is an optional integer property marked with the XmlElement attribute "worksheetindex". */
  worksheetIndex?: number;
  /** Indicates whether this name is referred by other formulas. */
  isReferred?: boolean;
  /** Indicates whether the name is visible. */
  isVisible?: boolean;
  /** Gets or sets a R1C1 reference of the . */
  r1C1RefersTo?: string;
  /** Returns or sets the formula that the name is defined to refer to, beginning with an equal sign. */
  refersTo?: string;
  /** Gets the name text of the object. */
  text?: string;
}

export default class Name extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    comment: 'Comment',
    worksheetIndex: 'WorksheetIndex',
    isReferred: 'IsReferred',
    isVisible: 'IsVisible',
    r1C1RefersTo: 'R1C1RefersTo',
    refersTo: 'RefersTo',
    text: 'Text',
  };
  declare comment?: string;
  declare worksheetIndex?: number;
  declare isReferred?: boolean;
  declare isVisible?: boolean;
  declare r1C1RefersTo?: string;
  declare refersTo?: string;
  declare text?: string;

  constructor(init: NameInit = {}) {
    super(init);
    this.comment = init.comment;
    this.worksheetIndex = init.worksheetIndex;
    this.isReferred = init.isReferred;
    this.isVisible = init.isVisible;
    this.r1C1RefersTo = init.r1C1RefersTo;
    this.refersTo = init.refersTo;
    this.text = init.text;
  }
}
