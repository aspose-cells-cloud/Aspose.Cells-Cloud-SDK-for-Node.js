// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostDigitalSignatureRequest - POST /v3.0/cells/{name}/digitalsignature
 */
export interface PostDigitalSignatureRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostDigitalSignatureRequest extends RequestOption {
  digitalsignaturefile: string;
  name: string;
  password: string;
  folder?: string;
  storageName?: string;

  constructor(digitalsignaturefile: string, name: string, password: string, opts: PostDigitalSignatureRequestOptions = {}) {
    super();
    this.digitalsignaturefile = digitalsignaturefile;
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
    if (this.digitalsignaturefile === undefined || this.digitalsignaturefile === null) {
      missing.push('digitalsignaturefile');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.password === undefined || this.password === null) {
      missing.push('password');
    }
    if (missing.length > 0) {
      throw new Error('PostDigitalSignatureRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/digitalsignature';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['digitalsignaturefile'] = String(this.digitalsignaturefile ?? '');
    query['password'] = String(this.password ?? '');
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
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
