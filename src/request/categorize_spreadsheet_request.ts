// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * CategorizeSpreadsheetRequest - PUT /v4.0/cells/ai/categorize/spreadsheet
 */
export interface CategorizeSpreadsheetRequestOptions {
  /** Optional: Name for the new categorization column (default: "AI Category"). */
  newColumnName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Optional: The worksheet name to process. If not specified, all worksheets will be processed. */
  sheetName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class CategorizeSpreadsheetRequest extends RequestOption {
  spreadsheet: any;
  targetColumn: string;
  newColumnName?: string;
  password?: string;
  region?: string;
  sheetName?: string;

  constructor(spreadsheet: any, targetColumn: string, opts: CategorizeSpreadsheetRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.targetColumn = targetColumn;
    this.newColumnName = opts.newColumnName;
    this.password = opts.password;
    this.region = opts.region;
    this.sheetName = opts.sheetName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.targetColumn === undefined || this.targetColumn === null) {
      missing.push('targetColumn');
    }
    if (missing.length > 0) {
      throw new Error('CategorizeSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/ai/categorize/spreadsheet';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['targetColumn'] = String(this.targetColumn ?? '');
    if (this.sheetName !== undefined && this.sheetName !== null && this.sheetName !== '') {
      query['sheetName'] = String(this.sheetName);
    }
    if (this.newColumnName !== undefined && this.newColumnName !== null && this.newColumnName !== '') {
      query['newColumnName'] = String(this.newColumnName);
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
