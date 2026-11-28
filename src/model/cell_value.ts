// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Style from './style.js';

/**
 * CellValue
 *
 * Represents the cell value and corresponding type.
 */
export interface CellValueInit {
  /** A public integer property called "rowIndex" with both getter and setter. */
  rowIndex?: number;
  columnIndex?: number;
  type?: string;
  value?: string;
  formula?: string;
  style?: Style;
}

export default class CellValue extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    rowIndex: 'rowIndex',
    columnIndex: 'columnIndex',
    type: 'type',
    value: 'value',
    formula: 'formula',
    style: 'style',
  };
  declare rowIndex?: number;
  declare columnIndex?: number;
  declare type?: string;
  declare value?: string;
  declare formula?: string;
  declare style?: Style;

  constructor(init: CellValueInit = {}) {
    super();
    this.rowIndex = init.rowIndex;
    this.columnIndex = init.columnIndex;
    this.type = init.type;
    this.value = init.value;
    this.formula = init.formula;
    this.style = init.style;
  }
}
