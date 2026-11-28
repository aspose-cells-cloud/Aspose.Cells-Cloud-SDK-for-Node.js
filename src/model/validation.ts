// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type CellArea from './cell_area.js';

/**
 * Validation
 *
 * Represents data validation.settings.
 */
export interface ValidationInit extends LinkElementInit {
  /** Represents the validation alert style. */
  alertStyle?: string;
  /** Represents a collection of Aspose.Cells.CellArea which contains the data validation settings. */
  areaList?: Array<CellArea>;
  /** Represents the data validation error message. */
  errorMessage?: string;
  /** Represents the title of the data-validation error dialog box. */
  errorTitle?: string;
  /** Represents the value or expression associated with the data validation. */
  formula1?: string;
  /** Represents the value or expression associated with the data validation. */
  formula2?: string;
  /** Indicates whether blank values are permitted by the range data validation. */
  ignoreBlank?: boolean;
  /** Indicates whether data validation displays a drop-down list that contains acceptable values. */
  inCellDropDown?: boolean;
  /** Represents the data validation input message. */
  inputMessage?: string;
  /** Represents the title of the data-validation input dialog box. */
  inputTitle?: string;
  /** Represents the operator for the data validation. */
  operator?: string;
  /** Indicates whether the data validation error message will be displayed whenever the user enters invalid data. */
  showError?: boolean;
  /** Indicates whether the data validation input message will be displayed whenever the user selects a cell in the data validation range. */
  showInput?: boolean;
  /** Represents the data validation type. */
  type?: string;
  /** Represents the first value associated with the data validation. */
  value1?: string;
  /** Represents the second value associated with the data validation. */
  value2?: string;
}

export default class Validation extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    alertStyle: 'AlertStyle',
    areaList: 'AreaList',
    errorMessage: 'ErrorMessage',
    errorTitle: 'ErrorTitle',
    formula1: 'Formula1',
    formula2: 'Formula2',
    ignoreBlank: 'IgnoreBlank',
    inCellDropDown: 'InCellDropDown',
    inputMessage: 'InputMessage',
    inputTitle: 'InputTitle',
    operator: 'Operator',
    showError: 'ShowError',
    showInput: 'ShowInput',
    type: 'Type',
    value1: 'Value1',
    value2: 'Value2',
  };
  declare alertStyle?: string;
  declare areaList?: Array<CellArea>;
  declare errorMessage?: string;
  declare errorTitle?: string;
  declare formula1?: string;
  declare formula2?: string;
  declare ignoreBlank?: boolean;
  declare inCellDropDown?: boolean;
  declare inputMessage?: string;
  declare inputTitle?: string;
  declare operator?: string;
  declare showError?: boolean;
  declare showInput?: boolean;
  declare type?: string;
  declare value1?: string;
  declare value2?: string;

  constructor(init: ValidationInit = {}) {
    super(init);
    this.alertStyle = init.alertStyle;
    this.areaList = init.areaList;
    this.errorMessage = init.errorMessage;
    this.errorTitle = init.errorTitle;
    this.formula1 = init.formula1;
    this.formula2 = init.formula2;
    this.ignoreBlank = init.ignoreBlank;
    this.inCellDropDown = init.inCellDropDown;
    this.inputMessage = init.inputMessage;
    this.inputTitle = init.inputTitle;
    this.operator = init.operator;
    this.showError = init.showError;
    this.showInput = init.showInput;
    this.type = init.type;
    this.value1 = init.value1;
    this.value2 = init.value2;
  }
}
