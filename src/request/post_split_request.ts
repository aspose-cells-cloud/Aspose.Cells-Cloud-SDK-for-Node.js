// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostSplitRequest - POST /v3.0/cells/split
 */
export interface PostSplitRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** sheet index */
  from?: number;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** sheet index */
  to?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostSplitRequest extends RequestOption {
  file: any;
  outFormat: string;
  checkExcelRestriction?: boolean;
  from?: number;
  password?: string;
  region?: string;
  to?: number;

  constructor(file: any, outFormat: string, opts: PostSplitRequestOptions = {}) {
    super();
    this.file = file;
    this.outFormat = outFormat;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.from = opts.from;
    this.password = opts.password;
    this.region = opts.region;
    this.to = opts.to;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (this.outFormat === undefined || this.outFormat === null) {
      missing.push('outFormat');
    }
    if (missing.length > 0) {
      throw new Error('PostSplitRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/split';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['outFormat'] = String(this.outFormat ?? '');
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.from !== undefined && this.from !== null) {
      query['from'] = String(this.from);
    }
    if (this.to !== undefined && this.to !== null) {
      query['to'] = String(this.to);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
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
    if (this.file !== undefined && this.file !== null) {
      form['File'] = this.file;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
