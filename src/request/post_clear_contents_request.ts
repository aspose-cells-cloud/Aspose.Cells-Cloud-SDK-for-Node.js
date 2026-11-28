// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostClearContentsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/clearcontents
 */
export interface PostClearContentsRequestOptions {
  /** The end column index. */
  endColumn?: number;
  /** The end row index. */
  endRow?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** Represents the range to which the specified cells applies. */
  range?: string;
  /** The start column index. */
  startColumn?: number;
  /** The start row index. */
  startRow?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostClearContentsRequest extends RequestOption {
  name: string;
  sheetName: string;
  endColumn?: number;
  endRow?: number;
  folder?: string;
  range?: string;
  startColumn?: number;
  startRow?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PostClearContentsRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.endColumn = opts.endColumn;
    this.endRow = opts.endRow;
    this.folder = opts.folder;
    this.range = opts.range;
    this.startColumn = opts.startColumn;
    this.startRow = opts.startRow;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostClearContentsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/clearcontents';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.range !== undefined && this.range !== null && this.range !== '') {
      query['range'] = String(this.range);
    }
    if (this.startRow !== undefined && this.startRow !== null) {
      query['startRow'] = String(this.startRow);
    }
    if (this.startColumn !== undefined && this.startColumn !== null) {
      query['startColumn'] = String(this.startColumn);
    }
    if (this.endRow !== undefined && this.endRow !== null) {
      query['endRow'] = String(this.endRow);
    }
    if (this.endColumn !== undefined && this.endColumn !== null) {
      query['endColumn'] = String(this.endColumn);
    }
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
