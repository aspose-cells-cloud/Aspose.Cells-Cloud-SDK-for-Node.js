// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Name from '../model/name.js';

/**
 * PostWorkbookNameRequest - POST /v3.0/cells/{name}/names/{nameName}
 */
export interface PostWorkbookNameRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookNameRequest extends RequestOption {
  name: string;
  nameName: string;
  newName: Name;
  folder?: string;
  storageName?: string;

  constructor(name: string, nameName: string, newName: Name, opts: PostWorkbookNameRequestOptions = {}) {
    super();
    this.name = name;
    this.nameName = nameName;
    this.newName = newName;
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
    if (this.nameName === undefined || this.nameName === null) {
      missing.push('nameName');
    }
    if (this.newName === undefined || this.newName === null) {
      missing.push('newName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbookNameRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/names/{nameName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{nameName}', encodeURIComponent(String(this.nameName ?? '')));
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
    if (this.newName === undefined || this.newName === null) {
      return null;
    }
    return toJSONValue(this.newName);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
