// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * MoveFileRequest - PUT /v4.0/cells/storage/file/move/{srcPath}
 */
export interface MoveFileRequestOptions {
  /** Destination storage name */
  destStorageName?: string;
  /** Source storage name */
  srcStorageName?: string;
  /** File version ID to move */
  versionId?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class MoveFileRequest extends RequestOption {
  destPath: string;
  srcPath: string;
  destStorageName?: string;
  srcStorageName?: string;
  versionId?: string;

  constructor(destPath: string, srcPath: string, opts: MoveFileRequestOptions = {}) {
    super();
    this.destPath = destPath;
    this.srcPath = srcPath;
    this.destStorageName = opts.destStorageName;
    this.srcStorageName = opts.srcStorageName;
    this.versionId = opts.versionId;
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
      throw new Error('MoveFileRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/storage/file/move/{srcPath}';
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
    if (this.versionId !== undefined && this.versionId !== null && this.versionId !== '') {
      query['versionId'] = String(this.versionId);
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
