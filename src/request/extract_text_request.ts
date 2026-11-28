// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ExtractTextRequest - PUT /v4.0/cells/content/extract/text
 */
export interface ExtractTextRequestOptions {
  /** Indicates retrieving the first character or a specified number of characters from the right side of the selected cell. */
  afterPosition?: number;
  /** Indicates extracting the text after the specified characters or substrings. */
  afterText?: string;
  /** Indicates retrieving the first character or a specified number of characters from the left side of the selected cell. */
  beforePosition?: number;
  /** Indicates extracting the text before the specified characters or substrings. */
  beforeText?: string;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Specify the worksheet range of spreadsheet. */
  range?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Specify the worksheet of spreadsheet. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ExtractTextRequest extends RequestOption {
  extractTextType: string;
  outPositionRange: string;
  spreadsheet: any;
  afterPosition?: number;
  afterText?: string;
  beforePosition?: number;
  beforeText?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  range?: string;
  region?: string;
  worksheet?: string;

  constructor(extractTextType: string, outPositionRange: string, spreadsheet: any, opts: ExtractTextRequestOptions = {}) {
    super();
    this.extractTextType = extractTextType;
    this.outPositionRange = outPositionRange;
    this.spreadsheet = spreadsheet;
    this.afterPosition = opts.afterPosition;
    this.afterText = opts.afterText;
    this.beforePosition = opts.beforePosition;
    this.beforeText = opts.beforeText;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.range = opts.range;
    this.region = opts.region;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.extractTextType === undefined || this.extractTextType === null) {
      missing.push('extractTextType');
    }
    if (this.outPositionRange === undefined || this.outPositionRange === null) {
      missing.push('outPositionRange');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (missing.length > 0) {
      throw new Error('ExtractTextRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/content/extract/text';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['extractTextType'] = String(this.extractTextType ?? '');
    query['outPositionRange'] = String(this.outPositionRange ?? '');
    if (this.beforeText !== undefined && this.beforeText !== null && this.beforeText !== '') {
      query['beforeText'] = String(this.beforeText);
    }
    if (this.afterText !== undefined && this.afterText !== null && this.afterText !== '') {
      query['afterText'] = String(this.afterText);
    }
    if (this.beforePosition !== undefined && this.beforePosition !== null) {
      query['beforePosition'] = String(this.beforePosition);
    }
    if (this.afterPosition !== undefined && this.afterPosition !== null) {
      query['afterPosition'] = String(this.afterPosition);
    }
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
    }
    if (this.range !== undefined && this.range !== null && this.range !== '') {
      query['range'] = String(this.range);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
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
