// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SearchBrokenLinksInRemoteSpreadsheet_LegacyPutRequest - PUT /v4.0/cells/{name}/search/broken-links
 */
export interface SearchBrokenLinksInRemoteSpreadsheet_LegacyPutRequestOptions {
  /** Specify the cell area for the lookup */
  cellArea?: string;
  /** The folder path where the workbook is stored. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** Specify the worksheet for the lookup. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SearchBrokenLinksInRemoteSpreadsheet_LegacyPutRequest extends RequestOption {
  name: string;
  cellArea?: string;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;
  worksheet?: string;

  constructor(name: string, opts: SearchBrokenLinksInRemoteSpreadsheet_LegacyPutRequestOptions = {}) {
    super();
    this.name = name;
    this.cellArea = opts.cellArea;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('SearchBrokenLinksInRemoteSpreadsheet_LegacyPutRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/search/broken-links';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
    }
    if (this.cellArea !== undefined && this.cellArea !== null && this.cellArea !== '') {
      query['cellArea'] = String(this.cellArea);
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
