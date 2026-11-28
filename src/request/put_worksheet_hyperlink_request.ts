// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetHyperlinkRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/hyperlinks
 */
export interface PutWorksheetHyperlinkRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetHyperlinkRequest extends RequestOption {
  address: string;
  firstColumn: number;
  firstRow: number;
  name: string;
  sheetName: string;
  totalColumns: number;
  totalRows: number;
  folder?: string;
  storageName?: string;

  constructor(address: string, firstColumn: number, firstRow: number, name: string, sheetName: string, totalColumns: number, totalRows: number, opts: PutWorksheetHyperlinkRequestOptions = {}) {
    super();
    this.address = address;
    this.firstColumn = firstColumn;
    this.firstRow = firstRow;
    this.name = name;
    this.sheetName = sheetName;
    this.totalColumns = totalColumns;
    this.totalRows = totalRows;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.address === undefined || this.address === null) {
      missing.push('address');
    }
    if (this.firstColumn === undefined || this.firstColumn === null) {
      missing.push('firstColumn');
    }
    if (this.firstRow === undefined || this.firstRow === null) {
      missing.push('firstRow');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.totalColumns === undefined || this.totalColumns === null) {
      missing.push('totalColumns');
    }
    if (this.totalRows === undefined || this.totalRows === null) {
      missing.push('totalRows');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetHyperlinkRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/hyperlinks';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['firstRow'] = String(this.firstRow ?? '');
    query['firstColumn'] = String(this.firstColumn ?? '');
    query['totalRows'] = String(this.totalRows ?? '');
    query['totalColumns'] = String(this.totalColumns ?? '');
    query['address'] = String(this.address ?? '');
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
