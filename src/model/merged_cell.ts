// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * MergedCell
 *
 * I'm happy to help! Could you please provide me with the features you would like me to summarize for the class?
 */
export interface MergedCellInit extends LinkElementInit {
  /** An integer property named "EndColumn" with the XML element name "endcolumn". */
  endColumn?: number;
  endRow?: number;
  startColumn?: number;
  startRow?: number;
}

export default class MergedCell extends LinkElement {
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

  constructor(init: MergedCellInit = {}) {
    super(init);
    this.endColumn = init.endColumn;
    this.endRow = init.endRow;
    this.startColumn = init.startColumn;
    this.startRow = init.startRow;
  }
}
