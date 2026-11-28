// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ReplaceContentInRemoteRangeRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/ranges/{cellArea}/replace/content
 */
export interface ReplaceContentInRemoteRangeRequestOptions {
  /** The folder path where the workbook is stored. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ReplaceContentInRemoteRangeRequest extends RequestOption {
  cellArea: string;
  name: string;
  replaceText: string;
  searchText: string;
  worksheet: string;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;

  constructor(cellArea: string, name: string, replaceText: string, searchText: string, worksheet: string, opts: ReplaceContentInRemoteRangeRequestOptions = {}) {
    super();
    this.cellArea = cellArea;
    this.name = name;
    this.replaceText = replaceText;
    this.searchText = searchText;
    this.worksheet = worksheet;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellArea === undefined || this.cellArea === null) {
      missing.push('cellArea');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.replaceText === undefined || this.replaceText === null) {
      missing.push('replaceText');
    }
    if (this.searchText === undefined || this.searchText === null) {
      missing.push('searchText');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('ReplaceContentInRemoteRangeRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/ranges/{cellArea}/replace/content';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{cellArea}', encodeURIComponent(String(this.cellArea ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['searchText'] = String(this.searchText ?? '');
    query['replaceText'] = String(this.replaceText ?? '');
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
