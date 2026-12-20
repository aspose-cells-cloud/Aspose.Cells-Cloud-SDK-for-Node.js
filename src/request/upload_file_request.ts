// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * UploadFileRequest - PUT /v4.0/cells/storage/file/{path}
 */
export interface UploadFileRequestOptions {
  /** Storage name */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class UploadFileRequest extends RequestOption {
  path: string;
  uploadFiles: any;
  storageName?: string;

  constructor(path: string, uploadFiles: any, opts: UploadFileRequestOptions = {}) {
    super();
    this.path = path;
    this.uploadFiles = uploadFiles;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.path === undefined || this.path === null) {
      missing.push('path');
    }
    if (this.uploadFiles === undefined || this.uploadFiles === null || this.uploadFiles === '') {
      missing.push('UploadFiles');
    }
    if (missing.length > 0) {
      throw new Error('UploadFileRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/file/{path}';
    path = path.replace('{path}', encodeURIComponent(String(this.path ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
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
    if (this.uploadFiles !== undefined && this.uploadFiles !== null) {
      form['UploadFiles'] = this.uploadFiles;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
