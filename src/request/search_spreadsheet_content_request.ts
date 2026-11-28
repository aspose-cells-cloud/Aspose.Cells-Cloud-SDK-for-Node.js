// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SearchSpreadsheetContentRequest - PUT /v4.0/cells/search/content
 */
export interface SearchSpreadsheetContentRequestOptions {
  /** Specify the cell area for the lookup */
  cellArea?: string;
  /** Ignore the text of the search. */
  ignoringCase?: boolean;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Specify the worksheet for the lookup. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SearchSpreadsheetContentRequest extends RequestOption {
  searchText: string;
  spreadsheet: any;
  cellArea?: string;
  ignoringCase?: boolean;
  password?: string;
  region?: string;
  worksheet?: string;

  constructor(searchText: string, spreadsheet: any, opts: SearchSpreadsheetContentRequestOptions = {}) {
    super();
    this.searchText = searchText;
    this.spreadsheet = spreadsheet;
    this.cellArea = opts.cellArea;
    this.ignoringCase = opts.ignoringCase;
    this.password = opts.password;
    this.region = opts.region;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.searchText === undefined || this.searchText === null) {
      missing.push('searchText');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (missing.length > 0) {
      throw new Error('SearchSpreadsheetContentRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/search/content';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['searchText'] = String(this.searchText ?? '');
    if (this.ignoringCase !== undefined && this.ignoringCase !== null) {
      query['ignoringCase'] = String(this.ignoringCase);
    }
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
    }
    if (this.cellArea !== undefined && this.cellArea !== null && this.cellArea !== '') {
      query['cellArea'] = String(this.cellArea);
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
