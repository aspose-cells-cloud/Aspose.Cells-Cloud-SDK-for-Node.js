// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetListObjectRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listobjectindex}
 */
export interface GetWorksheetListObjectRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  format?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetListObjectRequest extends RequestOption {
  listobjectindex: number;
  name: string;
  sheetName: string;
  folder?: string;
  format?: string;
  storageName?: string;

  constructor(listobjectindex: number, name: string, sheetName: string, opts: GetWorksheetListObjectRequestOptions = {}) {
    super();
    this.listobjectindex = listobjectindex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.format = opts.format;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.listobjectindex === undefined || this.listobjectindex === null) {
      missing.push('listobjectindex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('GetWorksheetListObjectRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listobjectindex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{listobjectindex}', encodeURIComponent(String(this.listobjectindex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.format !== undefined && this.format !== null && this.format !== '') {
      query['format'] = String(this.format);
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
