// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Sparkline
 *
 * A sparkline represents a tiny chart or graphic in a worksheet cell that provides a visual representation of data.
 */
export interface SparklineInit {
  /** Gets the column index of the sparkline. */
  column?: number;
  /** Represents the data range of the sparkline. */
  dataRange?: string;
  /** Gets the row index of the sparkline. */
  row?: number;
}

export default class Sparkline extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    column: 'Column',
    dataRange: 'DataRange',
    row: 'Row',
  };
  declare column?: number;
  declare dataRange?: string;
  declare row?: number;

  constructor(init: SparklineInit = {}) {
    super();
    this.column = init.column;
    this.dataRange = init.dataRange;
    this.row = init.row;
  }
}
