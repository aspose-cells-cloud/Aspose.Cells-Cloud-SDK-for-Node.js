// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorkbooksMergeRequest - POST /v3.0/cells/{name}/merge
 */
export interface PostWorkbooksMergeRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Storage name. */
  mergedStorageName?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbooksMergeRequest extends RequestOption {
  mergeWith: string;
  name: string;
  folder?: string;
  mergedStorageName?: string;
  storageName?: string;

  constructor(mergeWith: string, name: string, opts: PostWorkbooksMergeRequestOptions = {}) {
    super();
    this.mergeWith = mergeWith;
    this.name = name;
    this.folder = opts.folder;
    this.mergedStorageName = opts.mergedStorageName;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.mergeWith === undefined || this.mergeWith === null) {
      missing.push('mergeWith');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbooksMergeRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/merge';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['mergeWith'] = String(this.mergeWith ?? '');
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.mergedStorageName !== undefined && this.mergedStorageName !== null && this.mergedStorageName !== '') {
      query['mergedStorageName'] = String(this.mergedStorageName);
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
