// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostCopyCellIntoCellRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/{destCellName}/copy
 */
export interface PostCopyCellIntoCellRequestOptions {
  /** The source cell name. */
  cellname?: string;
  /** The source column index. */
  column?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The source row index. */
  row?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostCopyCellIntoCellRequest extends RequestOption {
  destCellName: string;
  name: string;
  sheetName: string;
  worksheet: string;
  cellname?: string;
  column?: number;
  folder?: string;
  row?: number;
  storageName?: string;

  constructor(destCellName: string, name: string, sheetName: string, worksheet: string, opts: PostCopyCellIntoCellRequestOptions = {}) {
    super();
    this.destCellName = destCellName;
    this.name = name;
    this.sheetName = sheetName;
    this.worksheet = worksheet;
    this.cellname = opts.cellname;
    this.column = opts.column;
    this.folder = opts.folder;
    this.row = opts.row;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.destCellName === undefined || this.destCellName === null) {
      missing.push('destCellName');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('PostCopyCellIntoCellRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/{destCellName}/copy';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{destCellName}', encodeURIComponent(String(this.destCellName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['worksheet'] = String(this.worksheet ?? '');
    if (this.cellname !== undefined && this.cellname !== null && this.cellname !== '') {
      query['cellname'] = String(this.cellname);
    }
    if (this.row !== undefined && this.row !== null) {
      query['row'] = String(this.row);
    }
    if (this.column !== undefined && this.column !== null) {
      query['column'] = String(this.column);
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
