// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type PasswordRequest from '../model/password_request.js';

/**
 * PutDocumentProtectFromChangesRequest - PUT /v3.0/cells/{name}/writeProtection
 */
export interface PutDocumentProtectFromChangesRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutDocumentProtectFromChangesRequest extends RequestOption {
  name: string;
  password: PasswordRequest;
  folder?: string;
  storageName?: string;

  constructor(name: string, password: PasswordRequest, opts: PutDocumentProtectFromChangesRequestOptions = {}) {
    super();
    this.name = name;
    this.password = password;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.password === undefined || this.password === null) {
      missing.push('password');
    }
    if (missing.length > 0) {
      throw new Error('PutDocumentProtectFromChangesRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/writeProtection';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.password === undefined || this.password === null) {
      return null;
    }
    return toJSONValue(this.password);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
