// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostHideWorksheetColumnsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/hide
 */
export interface PostHideWorksheetColumnsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostHideWorksheetColumnsRequest extends RequestOption {
  name: string;
  sheetName: string;
  startColumn: number;
  totalColumns: number;
  folder?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, startColumn: number, totalColumns: number, opts: PostHideWorksheetColumnsRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.startColumn = startColumn;
    this.totalColumns = totalColumns;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.startColumn === undefined || this.startColumn === null) {
      missing.push('startColumn');
    }
    if (this.totalColumns === undefined || this.totalColumns === null) {
      missing.push('totalColumns');
    }
    if (missing.length > 0) {
      throw new Error('PostHideWorksheetColumnsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/hide';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['startColumn'] = String(this.startColumn ?? '');
    query['totalColumns'] = String(this.totalColumns ?? '');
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
