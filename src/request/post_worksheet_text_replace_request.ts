// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorksheetTextReplaceRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/replaceText
 */
export interface PostWorksheetTextReplaceRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetTextReplaceRequest extends RequestOption {
  name: string;
  newValue: string;
  oldValue: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, newValue: string, oldValue: string, sheetName: string, opts: PostWorksheetTextReplaceRequestOptions = {}) {
    super();
    this.name = name;
    this.newValue = newValue;
    this.oldValue = oldValue;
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
    if (this.newValue === undefined || this.newValue === null) {
      missing.push('newValue');
    }
    if (this.oldValue === undefined || this.oldValue === null) {
      missing.push('oldValue');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetTextReplaceRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/replaceText';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['oldValue'] = String(this.oldValue ?? '');
    query['newValue'] = String(this.newValue ?? '');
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
