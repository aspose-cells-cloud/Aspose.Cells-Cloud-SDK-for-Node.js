// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SpreadsheetDigitalsignatureRequest - PUT /v4.0/cells/digitalsignature/spreadsheet
 */
export interface SpreadsheetDigitalsignatureRequestOptions {
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SpreadsheetDigitalsignatureRequest extends RequestOption {
  password: string;
  spreadsheet: any;
  outPath?: string;
  outStorageName?: string;
  region?: string;

  constructor(password: string, spreadsheet: any, opts: SpreadsheetDigitalsignatureRequestOptions = {}) {
    super();
    this.password = password;
    this.spreadsheet = spreadsheet;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.password === undefined || this.password === null) {
      missing.push('password');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (missing.length > 0) {
      throw new Error('SpreadsheetDigitalsignatureRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/digitalsignature/spreadsheet';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['password'] = String(this.password ?? '');
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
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
