// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ConvertWorksheetToHtmlTableRequest - PUT /v4.0/cells/convert/worksheet/html-table
 */
export interface ConvertWorksheetToHtmlTableRequestOptions {
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ConvertWorksheetToHtmlTableRequest extends RequestOption {
  spreadsheet: any;
  worksheet: string;
  password?: string;
  region?: string;

  constructor(spreadsheet: any, worksheet: string, opts: ConvertWorksheetToHtmlTableRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.worksheet = worksheet;
    this.password = opts.password;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('ConvertWorksheetToHtmlTableRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/convert/worksheet/html-table';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['worksheet'] = String(this.worksheet ?? '');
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
