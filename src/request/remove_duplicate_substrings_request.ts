// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * RemoveDuplicateSubstringsRequest - PUT /v4.0/cells/content/remove/duplicate-substrings
 */
export interface RemoveDuplicateSubstringsRequestOptions {
  caseSensitive?: boolean;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Specify the worksheet range of spreadsheet. */
  range?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** collapse adjacent delimiters into a single separator. */
  treatConsecutiveDelimitersAsOne?: boolean;
  /** Specify the worksheet of spreadsheet. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class RemoveDuplicateSubstringsRequest extends RequestOption {
  delimiters: string;
  spreadsheet: any;
  caseSensitive?: boolean;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  range?: string;
  region?: string;
  treatConsecutiveDelimitersAsOne?: boolean;
  worksheet?: string;

  constructor(delimiters: string, spreadsheet: any, opts: RemoveDuplicateSubstringsRequestOptions = {}) {
    super();
    this.delimiters = delimiters;
    this.spreadsheet = spreadsheet;
    this.caseSensitive = opts.caseSensitive;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.range = opts.range;
    this.region = opts.region;
    this.treatConsecutiveDelimitersAsOne = opts.treatConsecutiveDelimitersAsOne;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.delimiters === undefined || this.delimiters === null) {
      missing.push('delimiters');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (missing.length > 0) {
      throw new Error('RemoveDuplicateSubstringsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/content/remove/duplicate-substrings';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['delimiters'] = String(this.delimiters ?? '');
    if (this.treatConsecutiveDelimitersAsOne !== undefined && this.treatConsecutiveDelimitersAsOne !== null) {
      query['treatConsecutiveDelimitersAsOne'] = String(this.treatConsecutiveDelimitersAsOne);
    }
    if (this.caseSensitive !== undefined && this.caseSensitive !== null) {
      query['caseSensitive'] = String(this.caseSensitive);
    }
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
    }
    if (this.range !== undefined && this.range !== null && this.range !== '') {
      query['range'] = String(this.range);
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
