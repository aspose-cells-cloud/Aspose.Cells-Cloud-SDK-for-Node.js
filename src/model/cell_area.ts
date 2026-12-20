// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CellArea
 *
 * Represent an area of cells.
 */
export interface CellAreaInit {
  endColumn?: number;
  endRow?: number;
  startColumn?: number;
  startRow?: number;
}

export default class CellArea extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    endColumn: 'EndColumn',
    endRow: 'EndRow',
    startColumn: 'StartColumn',
    startRow: 'StartRow',
  };
  declare endColumn?: number;
  declare endRow?: number;
  declare startColumn?: number;
  declare startRow?: number;

  constructor(init: CellAreaInit = {}) {
    super();
    this.endColumn = init.endColumn;
    this.endRow = init.endRow;
    this.startColumn = init.startColumn;
    this.startRow = init.startRow;
  }
}
