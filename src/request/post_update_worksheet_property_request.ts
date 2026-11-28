// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Worksheet from '../model/worksheet.js';

/**
 * PostUpdateWorksheetPropertyRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}
 */
export interface PostUpdateWorksheetPropertyRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostUpdateWorksheetPropertyRequest extends RequestOption {
  name: string;
  sheet: Worksheet;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, sheet: Worksheet, sheetName: string, opts: PostUpdateWorksheetPropertyRequestOptions = {}) {
    super();
    this.name = name;
    this.sheet = sheet;
    this.sheetName = sheetName;
    this.folder = opts.folder;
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
    if (this.sheet === undefined || this.sheet === null) {
      missing.push('sheet');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostUpdateWorksheetPropertyRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.sheet === undefined || this.sheet === null) {
      return null;
    }
    return toJSONValue(this.sheet);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
