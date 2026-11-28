// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ProtectWorkbookRequest from '../model/protect_workbook_request.js';

/**
 * PostProtectRequest - POST /v3.0/cells/protect
 */
export interface PostProtectRequestOptions {
  /** The password needed to open an Excel file. */
  password?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostProtectRequest extends RequestOption {
  file: any;
  protectWorkbookRequest: ProtectWorkbookRequest;
  password?: string;

  constructor(file: any, protectWorkbookRequest: ProtectWorkbookRequest, opts: PostProtectRequestOptions = {}) {
    super();
    this.file = file;
    this.protectWorkbookRequest = protectWorkbookRequest;
    this.password = opts.password;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (this.protectWorkbookRequest === undefined || this.protectWorkbookRequest === null) {
      missing.push('protectWorkbookRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostProtectRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/protect';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.protectWorkbookRequest === undefined || this.protectWorkbookRequest === null) {
      return null;
    }
    return toJSONValue(this.protectWorkbookRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    const form: Record<string, unknown> = {};
    if (this.file !== undefined && this.file !== null) {
      form['File'] = this.file;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
