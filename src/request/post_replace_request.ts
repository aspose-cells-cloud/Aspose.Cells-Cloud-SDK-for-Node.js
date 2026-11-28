// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostReplaceRequest - POST /v3.0/cells/replace
 */
export interface PostReplaceRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The worksheet name. Locate the specified text content in the worksheet. */
  sheetname?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostReplaceRequest extends RequestOption {
  file: any;
  newtext: string;
  text: string;
  checkExcelRestriction?: boolean;
  password?: string;
  sheetname?: string;

  constructor(file: any, newtext: string, text: string, opts: PostReplaceRequestOptions = {}) {
    super();
    this.file = file;
    this.newtext = newtext;
    this.text = text;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.password = opts.password;
    this.sheetname = opts.sheetname;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (this.newtext === undefined || this.newtext === null) {
      missing.push('newtext');
    }
    if (this.text === undefined || this.text === null) {
      missing.push('text');
    }
    if (missing.length > 0) {
      throw new Error('PostReplaceRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/replace';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['text'] = String(this.text ?? '');
    query['newtext'] = String(this.newtext ?? '');
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.sheetname !== undefined && this.sheetname !== null && this.sheetname !== '') {
      query['sheetname'] = String(this.sheetname);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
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
