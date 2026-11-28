// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorksheetListObjectInsertSlicerRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listObjectIndex}/InsertSlicer
 */
export interface PostWorksheetListObjectInsertSlicerRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetListObjectInsertSlicerRequest extends RequestOption {
  columnIndex: number;
  destCellName: string;
  listObjectIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(columnIndex: number, destCellName: string, listObjectIndex: number, name: string, sheetName: string, opts: PostWorksheetListObjectInsertSlicerRequestOptions = {}) {
    super();
    this.columnIndex = columnIndex;
    this.destCellName = destCellName;
    this.listObjectIndex = listObjectIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.columnIndex === undefined || this.columnIndex === null) {
      missing.push('columnIndex');
    }
    if (this.destCellName === undefined || this.destCellName === null) {
      missing.push('destCellName');
    }
    if (this.listObjectIndex === undefined || this.listObjectIndex === null) {
      missing.push('listObjectIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetListObjectInsertSlicerRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listObjectIndex}/InsertSlicer';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{listObjectIndex}', encodeURIComponent(String(this.listObjectIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['columnIndex'] = String(this.columnIndex ?? '');
    query['destCellName'] = String(this.destCellName ?? '');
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
