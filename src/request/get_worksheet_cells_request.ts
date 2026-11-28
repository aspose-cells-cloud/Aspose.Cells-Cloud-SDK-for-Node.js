// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetCellsRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/cells
 */
export interface GetWorksheetCellsRequestOptions {
  /** Maximum amount of cells in the response. */
  count?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** Begginig offset. */
  offest?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetCellsRequest extends RequestOption {
  name: string;
  sheetName: string;
  count?: number;
  folder?: string;
  offest?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: GetWorksheetCellsRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.count = opts.count;
    this.folder = opts.folder;
    this.offest = opts.offest;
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
      throw new Error('GetWorksheetCellsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.offest !== undefined && this.offest !== null) {
      query['offest'] = String(this.offest);
    }
    if (this.count !== undefined && this.count !== null) {
      query['count'] = String(this.count);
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
