// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SearchSpreadsheetBrokenLinksRequest - PUT /v4.0/cells/search/broken-links
 */
export interface SearchSpreadsheetBrokenLinksRequestOptions {
  /** Specify the cell area for the replace. */
  cellArea?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Specify the worksheet for the replace. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SearchSpreadsheetBrokenLinksRequest extends RequestOption {
  spreadsheet: any;
  cellArea?: string;
  password?: string;
  region?: string;
  worksheet?: string;

  constructor(spreadsheet: any, opts: SearchSpreadsheetBrokenLinksRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.cellArea = opts.cellArea;
    this.password = opts.password;
    this.region = opts.region;
    this.worksheet = opts.worksheet;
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
      throw new Error('SearchSpreadsheetBrokenLinksRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/search/broken-links';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
