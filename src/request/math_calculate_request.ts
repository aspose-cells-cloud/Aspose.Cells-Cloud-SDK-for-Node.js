// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * MathCalculateRequest - PUT /v4.0/cells/calculate/math
 */
export interface MathCalculateRequestOptions {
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

export default class MathCalculateRequest extends RequestOption {
  operation: string;
  spreadsheet: any;
  value: string;
  password?: string;
  range?: string;
  region?: string;
  worksheet?: string;

  constructor(operation: string, spreadsheet: any, value: string, opts: MathCalculateRequestOptions = {}) {
    super();
    this.operation = operation;
    this.spreadsheet = spreadsheet;
    this.value = value;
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
    if (this.operation === undefined || this.operation === null) {
      missing.push('operation');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.value === undefined || this.value === null) {
      missing.push('value');
    }
    if (missing.length > 0) {
      throw new Error('MathCalculateRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/calculate/math';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['operation'] = String(this.operation ?? '');
    query['value'] = String(this.value ?? '');
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
    }
    if (this.range !== undefined && this.range !== null && this.range !== '') {
      query['range'] = String(this.range);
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
