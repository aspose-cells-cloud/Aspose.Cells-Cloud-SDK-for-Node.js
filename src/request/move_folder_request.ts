// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * MoveFolderRequest - PUT /v4.0/cells/storage/folder/move/{srcPath}
 */
export interface MoveFolderRequestOptions {
  /** Destination storage name */
  destStorageName?: string;
  /** Source storage name */
  srcStorageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class MoveFolderRequest extends RequestOption {
  destPath: string;
  srcPath: string;
  destStorageName?: string;
  srcStorageName?: string;

  constructor(destPath: string, srcPath: string, opts: MoveFolderRequestOptions = {}) {
    super();
    this.destPath = destPath;
    this.srcPath = srcPath;
    this.destStorageName = opts.destStorageName;
    this.srcStorageName = opts.srcStorageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.destPath === undefined || this.destPath === null) {
      missing.push('destPath');
    }
    if (this.srcPath === undefined || this.srcPath === null) {
      missing.push('srcPath');
    }
    if (missing.length > 0) {
      throw new Error('MoveFolderRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/folder/move/{srcPath}';
    path = path.replace('{srcPath}', encodeURIComponent(String(this.srcPath ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['destPath'] = String(this.destPath ?? '');
    if (this.srcStorageName !== undefined && this.srcStorageName !== null && this.srcStorageName !== '') {
      query['srcStorageName'] = String(this.srcStorageName);
    }
    if (this.destStorageName !== undefined && this.destStorageName !== null && this.destStorageName !== '') {
      query['destStorageName'] = String(this.destStorageName);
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
