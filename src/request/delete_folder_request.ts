// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteFolderRequest - DELETE /v4.0/cells/storage/folder/{path}
 */
export interface DeleteFolderRequestOptions {
  /** Enable to delete folders, subfolders and files */
  recursive?: boolean;
  /** Storage name */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteFolderRequest extends RequestOption {
  path: string;
  recursive?: boolean;
  storageName?: string;

  constructor(path: string, opts: DeleteFolderRequestOptions = {}) {
    super();
    this.path = path;
    this.recursive = opts.recursive;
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
    if (missing.length > 0) {
      throw new Error('DeleteFolderRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/folder/{path}';
    path = path.replace('{path}', encodeURIComponent(String(this.path ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.recursive !== undefined && this.recursive !== null) {
      query['recursive'] = String(this.recursive);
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
