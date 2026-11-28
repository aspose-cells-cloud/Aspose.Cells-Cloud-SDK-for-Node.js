// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * TrimCharacterRequest - PUT /v4.0/cells/content/trim
 */
export interface TrimCharacterRequestOptions {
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
  /** Remove all line breaks. */
  removeAllLineBreaks?: boolean;
  /** Remove extra line breaks. */
  removeExtraLineBreaks?: boolean;
  /** Specify the trim content. */
  trimContent?: string;
  /** Specify to trim content from the beginning. */
  trimLeading?: boolean;
  /** Remove non-breaking spaces. */
  trimNonBreakingSpaces?: boolean;
  /** Remove excess spaces between words within a cell. */
  trimSpaceBetweenWordTo1?: boolean;
  /** Specify to trim content from the end. */
  trimTrailing?: boolean;
  /** Specify the worksheet of spreadsheet. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class TrimCharacterRequest extends RequestOption {
  spreadsheet: any;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  range?: string;
  region?: string;
  removeAllLineBreaks?: boolean;
  removeExtraLineBreaks?: boolean;
  trimContent?: string;
  trimLeading?: boolean;
  trimNonBreakingSpaces?: boolean;
  trimSpaceBetweenWordTo1?: boolean;
  trimTrailing?: boolean;
  worksheet?: string;

  constructor(spreadsheet: any, opts: TrimCharacterRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.range = opts.range;
    this.region = opts.region;
    this.removeAllLineBreaks = opts.removeAllLineBreaks;
    this.removeExtraLineBreaks = opts.removeExtraLineBreaks;
    this.trimContent = opts.trimContent;
    this.trimLeading = opts.trimLeading;
    this.trimNonBreakingSpaces = opts.trimNonBreakingSpaces;
    this.trimSpaceBetweenWordTo1 = opts.trimSpaceBetweenWordTo1;
    this.trimTrailing = opts.trimTrailing;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (missing.length > 0) {
      throw new Error('TrimCharacterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/content/trim';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.trimContent !== undefined && this.trimContent !== null && this.trimContent !== '') {
      query['trimContent'] = String(this.trimContent);
    }
    if (this.trimLeading !== undefined && this.trimLeading !== null) {
      query['trimLeading'] = String(this.trimLeading);
    }
    if (this.trimTrailing !== undefined && this.trimTrailing !== null) {
      query['trimTrailing'] = String(this.trimTrailing);
    }
    if (this.trimSpaceBetweenWordTo1 !== undefined && this.trimSpaceBetweenWordTo1 !== null) {
      query['trimSpaceBetweenWordTo1'] = String(this.trimSpaceBetweenWordTo1);
    }
    if (this.trimNonBreakingSpaces !== undefined && this.trimNonBreakingSpaces !== null) {
      query['trimNonBreakingSpaces'] = String(this.trimNonBreakingSpaces);
    }
    if (this.removeExtraLineBreaks !== undefined && this.removeExtraLineBreaks !== null) {
      query['removeExtraLineBreaks'] = String(this.removeExtraLineBreaks);
    }
    if (this.removeAllLineBreaks !== undefined && this.removeAllLineBreaks !== null) {
      query['removeAllLineBreaks'] = String(this.removeAllLineBreaks);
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
