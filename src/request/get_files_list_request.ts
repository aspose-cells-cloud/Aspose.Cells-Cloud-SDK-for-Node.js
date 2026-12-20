// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetFilesListRequest - GET /v4.0/cells/storage/folder/{path}
 */
export interface GetFilesListRequestOptions {
  /** Folder path e.g. '/folder' */
  path?: string;
  /** Storage name */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetFilesListRequest extends RequestOption {
  path?: string;
  storageName?: string;

  constructor(opts: GetFilesListRequestOptions = {}) {
    super();
    this.path = opts.path;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/folder/{path}';
    if (this.path !== undefined && this.path !== null) {
      path = path.replace('{path}', encodeURIComponent(String(this.path ?? '')));
    }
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
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
