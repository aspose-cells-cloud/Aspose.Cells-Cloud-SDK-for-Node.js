// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostConvertWorkbookToMarkdownRequest - POST /v3.0/cells/convert/markdown
 */
export interface PostConvertWorkbookToMarkdownRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostConvertWorkbookToMarkdownRequest extends RequestOption {
  file: any;
  checkExcelRestriction?: boolean;
  fontsLocation?: string;
  password?: string;
  region?: string;

  constructor(file: any, opts: PostConvertWorkbookToMarkdownRequestOptions = {}) {
    super();
    this.file = file;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.fontsLocation = opts.fontsLocation;
    this.password = opts.password;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (missing.length > 0) {
      throw new Error('PostConvertWorkbookToMarkdownRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/convert/markdown';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['FontsLocation'] = String(this.fontsLocation);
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
