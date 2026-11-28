// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SmartMarkerTemplateRequest - PUT /v4.0/cells/report/smart/template
 */
export interface SmartMarkerTemplateRequestOptions {
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SmartMarkerTemplateRequest extends RequestOption {
  datafile: any;
  templatefile: any;
  password?: string;
  region?: string;

  constructor(datafile: any, templatefile: any, opts: SmartMarkerTemplateRequestOptions = {}) {
    super();
    this.datafile = datafile;
    this.templatefile = templatefile;
    this.password = opts.password;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.datafile === undefined || this.datafile === null || this.datafile === '') {
      missing.push('datafile');
    }
    if (this.templatefile === undefined || this.templatefile === null || this.templatefile === '') {
      missing.push('templatefile');
    }
    if (missing.length > 0) {
      throw new Error('SmartMarkerTemplateRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/report/smart/template';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.datafile !== undefined && this.datafile !== null) {
      form['datafile'] = this.datafile;
    }
    if (this.templatefile !== undefined && this.templatefile !== null) {
      form['templatefile'] = this.templatefile;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
