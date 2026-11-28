// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * AddWorksheetToSpreadsheetRequest - PUT /v4.0/cells/spreadsheet/add/worksheet
 */
export interface AddWorksheetToSpreadsheetRequestOptions {
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Specifies the position at which the new worksheet should be inserted.If not provided, the worksheet will be added at the end of the workbook. */
  position?: number;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Specifies the type of worksheet to be added.If not provided, a default worksheet type will be used. */
  sheetName?: string;
  /** Specifies the name of the new worksheet.If not provided, a default name will be assigned. */
  sheetType?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class AddWorksheetToSpreadsheetRequest extends RequestOption {
  spreadsheet: any;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  position?: number;
  region?: string;
  sheetName?: string;
  sheetType?: string;

  constructor(spreadsheet: any, opts: AddWorksheetToSpreadsheetRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.position = opts.position;
    this.region = opts.region;
    this.sheetName = opts.sheetName;
    this.sheetType = opts.sheetType;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (missing.length > 0) {
      throw new Error('AddWorksheetToSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/spreadsheet/add/worksheet';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.sheetType !== undefined && this.sheetType !== null && this.sheetType !== '') {
      query['sheetType'] = String(this.sheetType);
    }
    if (this.position !== undefined && this.position !== null) {
      query['position'] = String(this.position);
    }
    if (this.sheetName !== undefined && this.sheetName !== null && this.sheetName !== '') {
      query['sheetName'] = String(this.sheetName);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'multipart/form-data' };
  }

  getJsonBody(): unknown {
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    const form: Record<string, unknown> = {};
    if (this.spreadsheet !== undefined && this.spreadsheet !== null) {
      form['Spreadsheet'] = this.spreadsheet;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
