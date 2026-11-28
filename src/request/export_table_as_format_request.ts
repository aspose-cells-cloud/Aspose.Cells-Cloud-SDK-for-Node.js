// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ExportTableAsFormatRequest - GET /v4.0/cells/{name}/worksheets/{worksheet}/tables/{tableName}
 */
export interface ExportTableAsFormatRequestOptions {
  /** (Optional) Autofits all columns in worksheets. */
  autoColumnsFit?: boolean;
  /** (Optional) Autofits all rows in worksheets. */
  autoRowsFit?: boolean;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  folder?: string;
  /** Use Custom fonts. */
  fontsLocation?: string;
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
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ExportTableAsFormatRequest extends RequestOption {
  format: string;
  name: string;
  tableName: string;
  worksheet: string;
  autoColumnsFit?: boolean;
  autoRowsFit?: boolean;
  folder?: string;
  fontsLocation?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;
  storageName?: string;

  constructor(format: string, name: string, tableName: string, worksheet: string, opts: ExportTableAsFormatRequestOptions = {}) {
    super();
    this.format = format;
    this.name = name;
    this.tableName = tableName;
    this.worksheet = worksheet;
    this.autoColumnsFit = opts.autoColumnsFit;
    this.autoRowsFit = opts.autoRowsFit;
    this.folder = opts.folder;
    this.fontsLocation = opts.fontsLocation;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.format === undefined || this.format === null) {
      missing.push('format');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.tableName === undefined || this.tableName === null) {
      missing.push('tableName');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('ExportTableAsFormatRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/tables/{tableName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{tableName}', encodeURIComponent(String(this.tableName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['format'] = String(this.format ?? '');
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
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
    if (this.autoRowsFit !== undefined && this.autoRowsFit !== null) {
      query['AutoRowsFit'] = String(this.autoRowsFit);
    }
    if (this.autoColumnsFit !== undefined && this.autoColumnsFit !== null) {
      query['AutoColumnsFit'] = String(this.autoColumnsFit);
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
