// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostUpdateWorksheetRowRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/{rowIndex}
 */
export interface PostUpdateWorksheetRowRequestOptions {
  count?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The new row height. */
  height?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostUpdateWorksheetRowRequest extends RequestOption {
  name: string;
  rowIndex: number;
  sheetName: string;
  count?: number;
  folder?: string;
  height?: number;
  storageName?: string;

  constructor(name: string, rowIndex: number, sheetName: string, opts: PostUpdateWorksheetRowRequestOptions = {}) {
    super();
    this.name = name;
    this.rowIndex = rowIndex;
    this.sheetName = sheetName;
    this.count = opts.count;
    this.folder = opts.folder;
    this.height = opts.height;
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
    if (this.rowIndex === undefined || this.rowIndex === null) {
      missing.push('rowIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostUpdateWorksheetRowRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/{rowIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{rowIndex}', encodeURIComponent(String(this.rowIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.height !== undefined && this.height !== null) {
      query['height'] = String(this.height);
    }
    if (this.count !== undefined && this.count !== null) {
      query['count'] = String(this.count);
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
