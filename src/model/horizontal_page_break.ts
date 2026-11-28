// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * HorizontalPageBreak
 *
 * Encapsulates the object that represents a horizontal page break.
 */
export interface HorizontalPageBreakInit {
  /** Gets the zero based row index. */
  row?: number;
  /** Gets the end column index of this horizontal page break. */
  endColumn?: number;
  /** Gets the start column index of this horizontal page break. */
  startColumn?: number;
}

export default class HorizontalPageBreak extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    row: 'Row',
    endColumn: 'EndColumn',
    startColumn: 'StartColumn',
  };
  declare row?: number;
  declare endColumn?: number;
  declare startColumn?: number;

  constructor(init: HorizontalPageBreakInit = {}) {
    super();
    this.row = init.row;
    this.endColumn = init.endColumn;
    this.startColumn = init.startColumn;
  }
}
