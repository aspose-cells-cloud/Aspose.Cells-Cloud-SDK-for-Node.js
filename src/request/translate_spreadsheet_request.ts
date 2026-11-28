// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * TranslateSpreadsheetRequest - PUT /v4.0/cells/ai/translate/spreadsheet
 */
export interface TranslateSpreadsheetRequestOptions {
  /** Optional. API key for the custom AI service. */
  customApiKey?: string;
  /** Optional. Full Chat Completions endpoint URL. */
  customEndpoint?: string;
  /** Optional. Model name to use. */
  customModel?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class TranslateSpreadsheetRequest extends RequestOption {
  spreadsheet: any;
  targetLanguage: string;
  customApiKey?: string;
  customEndpoint?: string;
  customModel?: string;
  password?: string;
  region?: string;

  constructor(spreadsheet: any, targetLanguage: string, opts: TranslateSpreadsheetRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.targetLanguage = targetLanguage;
    this.customApiKey = opts.customApiKey;
    this.customEndpoint = opts.customEndpoint;
    this.customModel = opts.customModel;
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
    if (this.targetLanguage === undefined || this.targetLanguage === null) {
      missing.push('targetLanguage');
    }
    if (missing.length > 0) {
      throw new Error('TranslateSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/ai/translate/spreadsheet';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['targetLanguage'] = String(this.targetLanguage ?? '');
    if (this.customEndpoint !== undefined && this.customEndpoint !== null && this.customEndpoint !== '') {
      query['customEndpoint'] = String(this.customEndpoint);
    }
    if (this.customApiKey !== undefined && this.customApiKey !== null && this.customApiKey !== '') {
      query['customApiKey'] = String(this.customApiKey);
    }
    if (this.customModel !== undefined && this.customModel !== null && this.customModel !== '') {
      query['customModel'] = String(this.customModel);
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
