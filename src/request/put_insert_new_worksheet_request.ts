// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutInsertNewWorksheetRequest - PUT /v3.0/cells/{name}/worksheets/insert
 */
export interface PutInsertNewWorksheetRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  newsheetname?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutInsertNewWorksheetRequest extends RequestOption {
  index: number;
  name: string;
  sheetName: string;
  sheettype: string;
  folder?: string;
  newsheetname?: string;
  storageName?: string;

  constructor(index: number, name: string, sheetName: string, sheettype: string, opts: PutInsertNewWorksheetRequestOptions = {}) {
    super();
    this.index = index;
    this.name = name;
    this.sheetName = sheetName;
    this.sheettype = sheettype;
    this.folder = opts.folder;
    this.newsheetname = opts.newsheetname;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.index === undefined || this.index === null) {
      missing.push('index');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.sheettype === undefined || this.sheettype === null) {
      missing.push('sheettype');
    }
    if (missing.length > 0) {
      throw new Error('PutInsertNewWorksheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/insert';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['sheetName'] = String(this.sheetName ?? '');
    query['index'] = String(this.index ?? '');
    query['sheettype'] = String(this.sheettype ?? '');
    if (this.newsheetname !== undefined && this.newsheetname !== null && this.newsheetname !== '') {
      query['newsheetname'] = String(this.newsheetname);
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
