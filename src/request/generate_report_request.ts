// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GenerateReportRequest - PUT /v4.0/cells/report/generate
 */
export interface GenerateReportRequestOptions {
  /** (Optional) Autofits all columns in worksheets. */
  autoColumnsFit?: boolean;
  /** (Optional) Autofits all rows in worksheets. */
  autoRowsFit?: boolean;
  /** Output file name, optionally with ${Field} / {Field} placeholders. */
  filename?: string;
  /** The output format of the generated report (default: xlsx). */
  format?: string;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** The Smart Marker data source name; inferred from the template when omitted. */
  reportObjectName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GenerateReportRequest extends RequestOption {
  data: any;
  template: any;
  autoColumnsFit?: boolean;
  autoRowsFit?: boolean;
  filename?: string;
  format?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;
  reportObjectName?: string;

  constructor(data: any, template: any, opts: GenerateReportRequestOptions = {}) {
    super();
    this.data = data;
    this.template = template;
    this.autoColumnsFit = opts.autoColumnsFit;
    this.autoRowsFit = opts.autoRowsFit;
    this.filename = opts.filename;
    this.format = opts.format;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    this.reportObjectName = opts.reportObjectName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.data === undefined || this.data === null || this.data === '') {
      missing.push('data');
    }
    if (this.template === undefined || this.template === null || this.template === '') {
      missing.push('template');
    }
    if (missing.length > 0) {
      throw new Error('GenerateReportRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/report/generate';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.format !== undefined && this.format !== null && this.format !== '') {
      query['format'] = String(this.format);
    }
    if (this.reportObjectName !== undefined && this.reportObjectName !== null && this.reportObjectName !== '') {
      query['reportObjectName'] = String(this.reportObjectName);
    }
    if (this.filename !== undefined && this.filename !== null && this.filename !== '') {
      query['filename'] = String(this.filename);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.autoRowsFit !== undefined && this.autoRowsFit !== null) {
      query['AutoRowsFit'] = String(this.autoRowsFit);
    }
    if (this.autoColumnsFit !== undefined && this.autoColumnsFit !== null) {
      query['AutoColumnsFit'] = String(this.autoColumnsFit);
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
    if (this.data !== undefined && this.data !== null) {
      form['data'] = this.data;
    }
    if (this.template !== undefined && this.template !== null) {
      form['template'] = this.template;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
