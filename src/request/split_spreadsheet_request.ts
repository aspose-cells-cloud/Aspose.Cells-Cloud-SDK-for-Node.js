// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SplitSpreadsheetRequest - PUT /v4.0/cells/split/spreadsheet
 */
export interface SplitSpreadsheetRequestOptions {
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Begin worksheet index. */
  from?: number;
  /** The out file format. */
  outFormat?: string;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** End worksheet index. */
  to?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SplitSpreadsheetRequest extends RequestOption {
  spreadsheet: any;
  fontsLocation?: string;
  from?: number;
  outFormat?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;
  to?: number;

  constructor(spreadsheet: any, opts: SplitSpreadsheetRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.fontsLocation = opts.fontsLocation;
    this.from = opts.from;
    this.outFormat = opts.outFormat;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    this.to = opts.to;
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
      throw new Error('SplitSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/split/spreadsheet';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.from !== undefined && this.from !== null) {
      query['from'] = String(this.from);
    }
    if (this.to !== undefined && this.to !== null) {
      query['to'] = String(this.to);
    }
    if (this.outFormat !== undefined && this.outFormat !== null && this.outFormat !== '') {
      query['outFormat'] = String(this.outFormat);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['fontsLocation'] = String(this.fontsLocation);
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
