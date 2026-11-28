// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorksheetCellSetValueRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/{cellName}
 */
export interface PostWorksheetCellSetValueRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Formula for cell */
  formula?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The value type. */
  type?: string;
  /** The cell value. */
  value?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetCellSetValueRequest extends RequestOption {
  cellName: string;
  name: string;
  sheetName: string;
  folder?: string;
  formula?: string;
  storageName?: string;
  type?: string;
  value?: string;

  constructor(cellName: string, name: string, sheetName: string, opts: PostWorksheetCellSetValueRequestOptions = {}) {
    super();
    this.cellName = cellName;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.formula = opts.formula;
    this.storageName = opts.storageName;
    this.type = opts.type;
    this.value = opts.value;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellName === undefined || this.cellName === null) {
      missing.push('cellName');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetCellSetValueRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/{cellName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{cellName}', encodeURIComponent(String(this.cellName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.value !== undefined && this.value !== null && this.value !== '') {
      query['value'] = String(this.value);
    }
    if (this.type !== undefined && this.type !== null && this.type !== '') {
      query['type'] = String(this.type);
    }
    if (this.formula !== undefined && this.formula !== null && this.formula !== '') {
      query['formula'] = String(this.formula);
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
