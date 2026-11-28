// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostUngroupWorksheetRowsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/ungroup
 */
export interface PostUngroupWorksheetRowsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Is all row to be operated */
  isAll?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostUngroupWorksheetRowsRequest extends RequestOption {
  firstIndex: number;
  lastIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  isAll?: boolean;
  storageName?: string;

  constructor(firstIndex: number, lastIndex: number, name: string, sheetName: string, opts: PostUngroupWorksheetRowsRequestOptions = {}) {
    super();
    this.firstIndex = firstIndex;
    this.lastIndex = lastIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.isAll = opts.isAll;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.firstIndex === undefined || this.firstIndex === null) {
      missing.push('firstIndex');
    }
    if (this.lastIndex === undefined || this.lastIndex === null) {
      missing.push('lastIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostUngroupWorksheetRowsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/ungroup';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['firstIndex'] = String(this.firstIndex ?? '');
    query['lastIndex'] = String(this.lastIndex ?? '');
    if (this.isAll !== undefined && this.isAll !== null) {
      query['isAll'] = String(this.isAll);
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
