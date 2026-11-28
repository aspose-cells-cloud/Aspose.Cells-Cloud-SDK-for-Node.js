// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorksheetTextSearchRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/findText
 */
export interface PostWorksheetTextSearchRequestOptions {
  /** Original workbook folder. */
  folder?: string;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetTextSearchRequest extends RequestOption {
  name: string;
  sheetName: string;
  text: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, text: string, opts: PostWorksheetTextSearchRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.text = text;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.text === undefined || this.text === null) {
      missing.push('text');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetTextSearchRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/findText';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['text'] = String(this.text ?? '');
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
