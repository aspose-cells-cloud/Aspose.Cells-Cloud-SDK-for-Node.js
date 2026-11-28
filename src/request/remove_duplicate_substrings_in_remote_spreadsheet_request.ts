// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * RemoveDuplicateSubstringsInRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/remove/duplicate-substrings
 */
export interface RemoveDuplicateSubstringsInRemoteSpreadsheetRequestOptions {
  caseSensitive?: boolean;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** collapse adjacent delimiters into a single separator. */
  treatConsecutiveDelimitersAsOne?: boolean;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class RemoveDuplicateSubstringsInRemoteSpreadsheetRequest extends RequestOption {
  delimiters: string;
  name: string;
  range: string;
  worksheet: string;
  caseSensitive?: boolean;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;
  treatConsecutiveDelimitersAsOne?: boolean;

  constructor(delimiters: string, name: string, range: string, worksheet: string, opts: RemoveDuplicateSubstringsInRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.delimiters = delimiters;
    this.name = name;
    this.range = range;
    this.worksheet = worksheet;
    this.caseSensitive = opts.caseSensitive;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    this.treatConsecutiveDelimitersAsOne = opts.treatConsecutiveDelimitersAsOne;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.delimiters === undefined || this.delimiters === null) {
      missing.push('delimiters');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('RemoveDuplicateSubstringsInRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/remove/duplicate-substrings';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{range}', encodeURIComponent(String(this.range ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['delimiters'] = String(this.delimiters ?? '');
    if (this.treatConsecutiveDelimitersAsOne !== undefined && this.treatConsecutiveDelimitersAsOne !== null) {
      query['treatConsecutiveDelimitersAsOne'] = String(this.treatConsecutiveDelimitersAsOne);
    }
    if (this.caseSensitive !== undefined && this.caseSensitive !== null) {
      query['caseSensitive'] = String(this.caseSensitive);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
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
