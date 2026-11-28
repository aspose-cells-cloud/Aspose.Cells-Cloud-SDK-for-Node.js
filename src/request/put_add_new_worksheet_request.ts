// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutAddNewWorksheetRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}
 */
export interface PutAddNewWorksheetRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The new sheet position. */
  position?: number;
  /** Specifies the worksheet type(VB/Worksheet/Chart/BIFF4Macro/InternationalMacro/Other/Dialog). */
  sheettype?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutAddNewWorksheetRequest extends RequestOption {
  name: string;
  sheetName: string;
  folder?: string;
  position?: number;
  sheettype?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PutAddNewWorksheetRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.position = opts.position;
    this.sheettype = opts.sheettype;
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
      throw new Error('PutAddNewWorksheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.position !== undefined && this.position !== null) {
      query['position'] = String(this.position);
    }
    if (this.sheettype !== undefined && this.sheettype !== null && this.sheettype !== '') {
      query['sheettype'] = String(this.sheettype);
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
