// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostUnlockRequest - POST /v3.0/cells/unlock
 */
export interface PostUnlockRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostUnlockRequest extends RequestOption {
  file: any;
  password: string;

  constructor(file: any, password: string, opts: PostUnlockRequestOptions = {}) {
    super();
    this.file = file;
    this.password = password;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (this.password === undefined || this.password === null) {
      missing.push('password');
    }
    if (missing.length > 0) {
      throw new Error('PostUnlockRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/unlock';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['password'] = String(this.password ?? '');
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
