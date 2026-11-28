// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * VerticalPageBreak
 *
 * Encapsulates the object that represents a vertical page break.
 */
export interface VerticalPageBreakInit {
  /** Gets the column index of the vertical page break. */
  column?: number;
  /** Gets the end row index of the vertical page break. */
  endRow?: number;
  /** Gets the start row index of the vertical page break. */
  startRow?: number;
}

export default class VerticalPageBreak extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    column: 'Column',
    endRow: 'EndRow',
    startRow: 'StartRow',
  };
  declare column?: number;
  declare endRow?: number;
  declare startRow?: number;

  constructor(init: VerticalPageBreakInit = {}) {
    super();
    this.column = init.column;
    this.endRow = init.endRow;
    this.startRow = init.startRow;
  }
}
