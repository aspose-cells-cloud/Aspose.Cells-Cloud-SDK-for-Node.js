// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostAutofitWorksheetColumnsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/autofitcolumns
 */
export interface PostAutofitWorksheetColumnsRequestOptions {
  /** The end column index. */
  endColumn?: number;
  /** The folder where the file is situated. */
  folder?: string;
  onlyAuto?: boolean;
  /** The start column index. */
  startColumn?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostAutofitWorksheetColumnsRequest extends RequestOption {
  name: string;
  sheetName: string;
  endColumn?: number;
  folder?: string;
  onlyAuto?: boolean;
  startColumn?: number;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PostAutofitWorksheetColumnsRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.endColumn = opts.endColumn;
    this.folder = opts.folder;
    this.onlyAuto = opts.onlyAuto;
    this.startColumn = opts.startColumn;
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
      throw new Error('PostAutofitWorksheetColumnsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autofitcolumns';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.startColumn !== undefined && this.startColumn !== null) {
      query['startColumn'] = String(this.startColumn);
    }
    if (this.endColumn !== undefined && this.endColumn !== null) {
      query['endColumn'] = String(this.endColumn);
    }
    if (this.onlyAuto !== undefined && this.onlyAuto !== null) {
      query['onlyAuto'] = String(this.onlyAuto);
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
