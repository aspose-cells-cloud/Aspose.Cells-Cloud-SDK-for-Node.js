// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostHideWorksheetRowsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/hide
 */
export interface PostHideWorksheetRowsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostHideWorksheetRowsRequest extends RequestOption {
  name: string;
  sheetName: string;
  startrow: number;
  totalRows: number;
  folder?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, startrow: number, totalRows: number, opts: PostHideWorksheetRowsRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.startrow = startrow;
    this.totalRows = totalRows;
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
    if (this.startrow === undefined || this.startrow === null) {
      missing.push('startrow');
    }
    if (this.totalRows === undefined || this.totalRows === null) {
      missing.push('totalRows');
    }
    if (missing.length > 0) {
      throw new Error('PostHideWorksheetRowsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/hide';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['startrow'] = String(this.startrow ?? '');
    query['totalRows'] = String(this.totalRows ?? '');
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
