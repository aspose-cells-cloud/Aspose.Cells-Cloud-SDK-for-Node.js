// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetCellsRangeValueRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/ranges/value
 */
export interface GetWorksheetCellsRangeValueRequestOptions {
  /** Gets the count of columns in the range. */
  columnCount?: number;
  /** Gets the index of the first columnn of the range. */
  firstColumn?: number;
  /** Gets the index of the first row of the range. */
  firstRow?: number;
  /** Original workbook folder. */
  folder?: string;
  /** The range name. */
  namerange?: string;
  /** Gets the count of rows in the range. */
  rowCount?: number;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetCellsRangeValueRequest extends RequestOption {
  name: string;
  sheetName: string;
  columnCount?: number;
  firstColumn?: number;
  firstRow?: number;
  folder?: string;
  namerange?: string;
  rowCount?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: GetWorksheetCellsRangeValueRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.columnCount = opts.columnCount;
    this.firstColumn = opts.firstColumn;
    this.firstRow = opts.firstRow;
    this.folder = opts.folder;
    this.namerange = opts.namerange;
    this.rowCount = opts.rowCount;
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
      throw new Error('GetWorksheetCellsRangeValueRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges/value';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.namerange !== undefined && this.namerange !== null && this.namerange !== '') {
      query['namerange'] = String(this.namerange);
    }
    if (this.firstRow !== undefined && this.firstRow !== null) {
      query['firstRow'] = String(this.firstRow);
    }
    if (this.firstColumn !== undefined && this.firstColumn !== null) {
      query['firstColumn'] = String(this.firstColumn);
    }
    if (this.rowCount !== undefined && this.rowCount !== null) {
      query['rowCount'] = String(this.rowCount);
    }
    if (this.columnCount !== undefined && this.columnCount !== null) {
      query['columnCount'] = String(this.columnCount);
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
