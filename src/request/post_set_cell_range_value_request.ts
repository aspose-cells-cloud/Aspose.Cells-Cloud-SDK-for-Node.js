// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostSetCellRangeValueRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells
 */
export interface PostSetCellRangeValueRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostSetCellRangeValueRequest extends RequestOption {
  cellarea: string;
  name: string;
  sheetName: string;
  type: string;
  value: string;
  folder?: string;
  storageName?: string;

  constructor(cellarea: string, name: string, sheetName: string, type: string, value: string, opts: PostSetCellRangeValueRequestOptions = {}) {
    super();
    this.cellarea = cellarea;
    this.name = name;
    this.sheetName = sheetName;
    this.type = type;
    this.value = value;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellarea === undefined || this.cellarea === null) {
      missing.push('cellarea');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.type === undefined || this.type === null) {
      missing.push('type');
    }
    if (this.value === undefined || this.value === null) {
      missing.push('value');
    }
    if (missing.length > 0) {
      throw new Error('PostSetCellRangeValueRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['cellarea'] = String(this.cellarea ?? '');
    query['value'] = String(this.value ?? '');
    query['type'] = String(this.type ?? '');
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
