// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutInsertWorksheetRowsRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/
 */
export interface PutInsertWorksheetRowsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Number of rows to be operated. */
  totalRows?: number;
  /** Indicates if update references in other worksheets. */
  updateReference?: boolean;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutInsertWorksheetRowsRequest extends RequestOption {
  name: string;
  sheetName: string;
  startrow: number;
  folder?: string;
  storageName?: string;
  totalRows?: number;
  updateReference?: boolean;

  constructor(name: string, sheetName: string, startrow: number, opts: PutInsertWorksheetRowsRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.startrow = startrow;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    this.totalRows = opts.totalRows;
    this.updateReference = opts.updateReference;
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
    if (missing.length > 0) {
      throw new Error('PutInsertWorksheetRowsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['startrow'] = String(this.startrow ?? '');
    if (this.totalRows !== undefined && this.totalRows !== null) {
      query['totalRows'] = String(this.totalRows);
    }
    if (this.updateReference !== undefined && this.updateReference !== null) {
      query['updateReference'] = String(this.updateReference);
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
