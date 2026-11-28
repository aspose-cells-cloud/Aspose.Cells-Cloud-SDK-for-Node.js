// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorksheetPivotTableMoveRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/Move
 */
export interface PostWorksheetPivotTableMoveRequestOptions {
  /** Column index. */
  column?: number;
  /** The dest cell name. */
  destCellName?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** Row index. */
  row?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetPivotTableMoveRequest extends RequestOption {
  name: string;
  pivotTableIndex: number;
  sheetName: string;
  column?: number;
  destCellName?: string;
  folder?: string;
  row?: number;
  storageName?: string;

  constructor(name: string, pivotTableIndex: number, sheetName: string, opts: PostWorksheetPivotTableMoveRequestOptions = {}) {
    super();
    this.name = name;
    this.pivotTableIndex = pivotTableIndex;
    this.sheetName = sheetName;
    this.column = opts.column;
    this.destCellName = opts.destCellName;
    this.folder = opts.folder;
    this.row = opts.row;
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
    if (this.pivotTableIndex === undefined || this.pivotTableIndex === null) {
      missing.push('pivotTableIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetPivotTableMoveRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/Move';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.row !== undefined && this.row !== null) {
      query['row'] = String(this.row);
    }
    if (this.column !== undefined && this.column !== null) {
      query['column'] = String(this.column);
    }
    if (this.destCellName !== undefined && this.destCellName !== null && this.destCellName !== '') {
      query['destCellName'] = String(this.destCellName);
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
