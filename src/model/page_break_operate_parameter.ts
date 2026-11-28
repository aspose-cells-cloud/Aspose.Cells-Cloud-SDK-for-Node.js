// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';

/**
 * PageBreakOperateParameter
 *
 * Represents page break operate parameter.
 */
export interface PageBreakOperateParameterInit extends OperateParameterInit {
  /** Represents page break type. */
  pageBreakType?: string;
  /** Represents page break index. */
  index?: number;
  /** Represents row index of page break. */
  row?: number;
  /** Represents column index of page break. */
  column?: number;
  /** Represents start row index of page break. */
  startIndex?: number;
  /** Represents end row index of page break. */
  endIndex?: number;
}

export default class PageBreakOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pageBreakType: 'PageBreakType',
    index: 'Index',
    row: 'Row',
    column: 'Column',
    startIndex: 'StartIndex',
    endIndex: 'EndIndex',
  };
  declare pageBreakType?: string;
  declare index?: number;
  declare row?: number;
  declare column?: number;
  declare startIndex?: number;
  declare endIndex?: number;

  constructor(init: PageBreakOperateParameterInit = {}) {
    super(init);
    this.pageBreakType = init.pageBreakType;
    this.index = init.index;
    this.row = init.row;
    this.column = init.column;
    this.startIndex = init.startIndex;
    this.endIndex = init.endIndex;
  }
}
