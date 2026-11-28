// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Name from '../model/name.js';

/**
 * PutWorkbookNameRequest - PUT /v3.0/cells/{name}/names
 */
export interface PutWorkbookNameRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorkbookNameRequest extends RequestOption {
  name: string;
  newName: Name;
  folder?: string;
  storageName?: string;

  constructor(name: string, newName: Name, opts: PutWorkbookNameRequestOptions = {}) {
    super();
    this.name = name;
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
    if (this.newName === undefined || this.newName === null) {
      missing.push('newName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorkbookNameRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/names';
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
    if (this.newName === undefined || this.newName === null) {
      return null;
    }
    return toJSONValue(this.newName);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
