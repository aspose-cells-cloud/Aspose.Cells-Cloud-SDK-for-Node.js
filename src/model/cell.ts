// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Cell
 *
 * Encapsulates the object that represents a single Workbook cell.
 */
export interface CellInit extends LinkElementInit {
  /** Gets the name of the cell. */
  name?: string;
  /** Gets row number (zero based) of the cell. */
  row?: number;
  /** Gets column number (zero based) of the cell. */
  column?: number;
  /** Gets the value contained in this cell. */
  value?: string;
  /** Represents cell value type. */
  type?: string;
  /** Gets or sets a formula of the . */
  formula?: string;
  /** Represents if the specified cell contains formula. */
  isFormula?: boolean;
  /** Checks if a cell is part of a merged range or not. */
  isMerged?: boolean;
  /** Indicates the cell's formula is and array formula and it is the first cell of the array. */
  isArrayHeader?: boolean;
  /** Indicates whether the cell formula is an array formula. */
  isInArray?: boolean;
  /** Checks if the value of this cell is an error. */
  isErrorValue?: boolean;
  /** Indicates whether this cell is part of table formula. */
  isInTable?: boolean;
  /** Indicates if the cell's style is set. If return false, it means this cell has a default cell format. */
  isStyleSet?: boolean;
  /** Gets and sets the html string which contains data and some formats in this cell. */
  htmlString?: string;
  /** This class property represents a style element with the specified XML element name. */
  style?: LinkElement;
  /** Gets the parent worksheet. */
  worksheet?: string;
}

export default class Cell extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    row: 'Row',
    column: 'Column',
    value: 'Value',
    type: 'Type',
    formula: 'Formula',
    isFormula: 'IsFormula',
    isMerged: 'IsMerged',
    isArrayHeader: 'IsArrayHeader',
    isInArray: 'IsInArray',
    isErrorValue: 'IsErrorValue',
    isInTable: 'IsInTable',
    isStyleSet: 'IsStyleSet',
    htmlString: 'HtmlString',
    style: 'Style',
    worksheet: 'Worksheet',
  };
  declare name?: string;
  declare row?: number;
  declare column?: number;
  declare value?: string;
  declare type?: string;
  declare formula?: string;
  declare isFormula?: boolean;
  declare isMerged?: boolean;
  declare isArrayHeader?: boolean;
  declare isInArray?: boolean;
  declare isErrorValue?: boolean;
  declare isInTable?: boolean;
  declare isStyleSet?: boolean;
  declare htmlString?: string;
  declare style?: LinkElement;
  declare worksheet?: string;

  constructor(init: CellInit = {}) {
    super(init);
    this.name = init.name;
    this.row = init.row;
    this.column = init.column;
    this.value = init.value;
    this.type = init.type;
    this.formula = init.formula;
    this.isFormula = init.isFormula;
    this.isMerged = init.isMerged;
    this.isArrayHeader = init.isArrayHeader;
    this.isInArray = init.isInArray;
    this.isErrorValue = init.isErrorValue;
    this.isInTable = init.isInTable;
    this.isStyleSet = init.isStyleSet;
    this.htmlString = init.htmlString;
    this.style = init.style;
    this.worksheet = init.worksheet;
  }
}
