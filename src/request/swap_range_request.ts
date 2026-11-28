// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SwapRangeRequest - PUT /v4.0/cells/swap/range
 */
export interface SwapRangeRequestOptions {
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SwapRangeRequest extends RequestOption {
  range1: string;
  range2: string;
  spreadsheet: any;
  worksheet1: string;
  worksheet2: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;

  constructor(range1: string, range2: string, spreadsheet: any, worksheet1: string, worksheet2: string, opts: SwapRangeRequestOptions = {}) {
    super();
    this.range1 = range1;
    this.range2 = range2;
    this.spreadsheet = spreadsheet;
    this.worksheet1 = worksheet1;
    this.worksheet2 = worksheet2;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.range1 === undefined || this.range1 === null) {
      missing.push('range1');
    }
    if (this.range2 === undefined || this.range2 === null) {
      missing.push('range2');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.worksheet1 === undefined || this.worksheet1 === null) {
      missing.push('worksheet1');
    }
    if (this.worksheet2 === undefined || this.worksheet2 === null) {
      missing.push('worksheet2');
    }
    if (missing.length > 0) {
      throw new Error('SwapRangeRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/swap/range';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['worksheet1'] = String(this.worksheet1 ?? '');
    query['range1'] = String(this.range1 ?? '');
    query['worksheet2'] = String(this.worksheet2 ?? '');
    query['range2'] = String(this.range2 ?? '');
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
