// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetListObjectRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/listobjects
 */
export interface PutWorksheetListObjectRequestOptions {
  /** Indicate whether display name. */
  displayName?: string;
  /** The start column of the list range. */
  endColumn?: number;
  /** The start row of the list range. */
  endRow?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** Indicate whether the range has headers. */
  hasHeaders?: boolean;
  /** Indicate whether show totals. */
  showTotals?: boolean;
  /** The start column of the list range. */
  startColumn?: number;
  /** The start row of the list range. */
  startRow?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetListObjectRequest extends RequestOption {
  name: string;
  sheetName: string;
  displayName?: string;
  endColumn?: number;
  endRow?: number;
  folder?: string;
  hasHeaders?: boolean;
  showTotals?: boolean;
  startColumn?: number;
  startRow?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PutWorksheetListObjectRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.displayName = opts.displayName;
    this.endColumn = opts.endColumn;
    this.endRow = opts.endRow;
    this.folder = opts.folder;
    this.hasHeaders = opts.hasHeaders;
    this.showTotals = opts.showTotals;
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
      throw new Error('PutWorksheetListObjectRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/listobjects';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.hasHeaders !== undefined && this.hasHeaders !== null) {
      query['hasHeaders'] = String(this.hasHeaders);
    }
    if (this.displayName !== undefined && this.displayName !== null && this.displayName !== '') {
      query['displayName'] = String(this.displayName);
    }
    if (this.showTotals !== undefined && this.showTotals !== null) {
      query['showTotals'] = String(this.showTotals);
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
