// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ConvertRangeToImageRequest - PUT /v4.0/cells/convert/range/image
 */
export interface ConvertRangeToImageRequestOptions {
  /** (Optional) Autofits all columns in worksheets. */
  autoColumnsFit?: boolean;
  /** (Optional) Autofits all rows in worksheets. */
  autoRowsFit?: boolean;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Represents if row and column headings are printed with this page. */
  printHeadings?: boolean;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ConvertRangeToImageRequest extends RequestOption {
  format: string;
  range: string;
  spreadsheet: any;
  worksheet: string;
  autoColumnsFit?: boolean;
  autoRowsFit?: boolean;
  fontsLocation?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  printHeadings?: boolean;
  region?: string;

  constructor(format: string, range: string, spreadsheet: any, worksheet: string, opts: ConvertRangeToImageRequestOptions = {}) {
    super();
    this.format = format;
    this.range = range;
    this.spreadsheet = spreadsheet;
    this.worksheet = worksheet;
    this.autoColumnsFit = opts.autoColumnsFit;
    this.autoRowsFit = opts.autoRowsFit;
    this.fontsLocation = opts.fontsLocation;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.printHeadings = opts.printHeadings;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.format === undefined || this.format === null) {
      missing.push('format');
    }
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('ConvertRangeToImageRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/convert/range/image';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['worksheet'] = String(this.worksheet ?? '');
    query['range'] = String(this.range ?? '');
    query['format'] = String(this.format ?? '');
    if (this.printHeadings !== undefined && this.printHeadings !== null) {
      query['printHeadings'] = String(this.printHeadings);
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
    return { 'Content-Type': 'multipart/form-data' };
  }

  getJsonBody(): unknown {
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    const form: Record<string, unknown> = {};
    if (this.spreadsheet !== undefined && this.spreadsheet !== null) {
      form['Spreadsheet'] = this.spreadsheet;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
