// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * SplitRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/split/spreadsheet
 */
export interface SplitRemoteSpreadsheetRequestOptions {
  /** The folder path where the workbook is stored. */
  folder?: string;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Begin worksheet index. */
  from?: number;
  /** The desired output format (e.g., "Xlsx", "Pdf", "Csv"). */
  outFormat?: string;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** End worksheet index. */
  to?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class SplitRemoteSpreadsheetRequest extends RequestOption {
  name: string;
  folder?: string;
  fontsLocation?: string;
  from?: number;
  outFormat?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;
  storageName?: string;
  to?: number;

  constructor(name: string, opts: SplitRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.name = name;
    this.folder = opts.folder;
    this.fontsLocation = opts.fontsLocation;
    this.from = opts.from;
    this.outFormat = opts.outFormat;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    this.to = opts.to;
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
      throw new Error('SplitRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/split/spreadsheet';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.from !== undefined && this.from !== null) {
      query['from'] = String(this.from);
    }
    if (this.to !== undefined && this.to !== null) {
      query['to'] = String(this.to);
    }
    if (this.outFormat !== undefined && this.outFormat !== null && this.outFormat !== '') {
      query['outFormat'] = String(this.outFormat);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['fontsLocation'] = String(this.fontsLocation);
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
