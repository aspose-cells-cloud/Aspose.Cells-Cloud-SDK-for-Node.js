// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SplitTableRequest - PUT /v4.0/cells/split/table
 */
export interface SplitTableRequestOptions {
  /** Use Custom fonts. */
  fontsLocation?: string;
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

export default class SplitTableRequest extends RequestOption {
  saveSplitColumn: boolean;
  splitColumnName: string;
  splitRowNumber: number;
  spreadsheet: any;
  tableName: string;
  toMultipleFiles: boolean;
  toNewWorkbook: boolean;
  worksheet: string;
  fontsLocation?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;

  constructor(saveSplitColumn: boolean, splitColumnName: string, splitRowNumber: number, spreadsheet: any, tableName: string, toMultipleFiles: boolean, toNewWorkbook: boolean, worksheet: string, opts: SplitTableRequestOptions = {}) {
    super();
    this.saveSplitColumn = saveSplitColumn;
    this.splitColumnName = splitColumnName;
    this.splitRowNumber = splitRowNumber;
    this.spreadsheet = spreadsheet;
    this.tableName = tableName;
    this.toMultipleFiles = toMultipleFiles;
    this.toNewWorkbook = toNewWorkbook;
    this.worksheet = worksheet;
    this.fontsLocation = opts.fontsLocation;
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
    if (this.saveSplitColumn === undefined || this.saveSplitColumn === null) {
      missing.push('saveSplitColumn');
    }
    if (this.splitColumnName === undefined || this.splitColumnName === null) {
      missing.push('splitColumnName');
    }
    if (this.splitRowNumber === undefined || this.splitRowNumber === null) {
      missing.push('splitRowNumber');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.tableName === undefined || this.tableName === null) {
      missing.push('tableName');
    }
    if (this.toMultipleFiles === undefined || this.toMultipleFiles === null) {
      missing.push('toMultipleFiles');
    }
    if (this.toNewWorkbook === undefined || this.toNewWorkbook === null) {
      missing.push('toNewWorkbook');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('SplitTableRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/split/table';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['worksheet'] = String(this.worksheet ?? '');
    query['tableName'] = String(this.tableName ?? '');
    query['splitColumnName'] = String(this.splitColumnName ?? '');
    query['saveSplitColumn'] = String(this.saveSplitColumn ?? '');
    query['splitRowNumber'] = String(this.splitRowNumber ?? '');
    query['toNewWorkbook'] = String(this.toNewWorkbook ?? '');
    query['toMultipleFiles'] = String(this.toMultipleFiles ?? '');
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
