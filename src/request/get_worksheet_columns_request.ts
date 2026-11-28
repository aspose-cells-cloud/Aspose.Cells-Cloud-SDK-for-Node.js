// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetColumnsRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/
 */
export interface GetWorksheetColumnsRequestOptions {
  count?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The file name. */
  name?: string;
  /** The workdook folder. */
  offset?: number;
  /** The worksheet name. */
  sheetName?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetColumnsRequest extends RequestOption {
  count?: number;
  folder?: string;
  name?: string;
  offset?: number;
  sheetName?: string;
  storageName?: string;

  constructor(opts: GetWorksheetColumnsRequestOptions = {}) {
    super();
    this.count = opts.count;
    this.folder = opts.folder;
    this.name = opts.name;
    this.offset = opts.offset;
    this.sheetName = opts.sheetName;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/';
    if (this.name !== undefined && this.name !== null) {
      path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    }
    if (this.sheetName !== undefined && this.sheetName !== null) {
      path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    }
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.offset !== undefined && this.offset !== null) {
      query['offset'] = String(this.offset);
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
