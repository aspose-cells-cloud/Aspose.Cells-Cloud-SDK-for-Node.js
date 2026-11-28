// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * AggregateCellsByColorRequest - PUT /v4.0/cells/calculate/aggregate/color
 */
export interface AggregateCellsByColorRequestOptions {
  /** Indicates the content to sum and count based on background color and/or font color. */
  colorPosition?: string;
  /** Specify calculation operation methods, including Sum, Count, Average, Min, and Max. */
  operation?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Specified range. */
  range?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Specified worksheet. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class AggregateCellsByColorRequest extends RequestOption {
  spreadsheet: any;
  colorPosition?: string;
  operation?: string;
  password?: string;
  range?: string;
  region?: string;
  worksheet?: string;

  constructor(spreadsheet: any, opts: AggregateCellsByColorRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.colorPosition = opts.colorPosition;
    this.operation = opts.operation;
    this.password = opts.password;
    this.range = opts.range;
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
      throw new Error('AggregateCellsByColorRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/calculate/aggregate/color';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
    }
    if (this.range !== undefined && this.range !== null && this.range !== '') {
      query['range'] = String(this.range);
    }
    if (this.operation !== undefined && this.operation !== null && this.operation !== '') {
      query['operation'] = String(this.operation);
    }
    if (this.colorPosition !== undefined && this.colorPosition !== null && this.colorPosition !== '') {
      query['colorPosition'] = String(this.colorPosition);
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
