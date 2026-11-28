// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * TrimCharacterInRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/trim
 */
export interface TrimCharacterInRemoteSpreadsheetRequestOptions {
  /** Specify the spreadsheet storage position on remote server */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Remove all line breaks. */
  removeAllLineBreaks?: boolean;
  /** Remove extra line breaks. */
  removeExtraLineBreaks?: boolean;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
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
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class TrimCharacterInRemoteSpreadsheetRequest extends RequestOption {
  name: string;
  range: string;
  worksheet: string;
  folder?: string;
  password?: string;
  region?: string;
  removeAllLineBreaks?: boolean;
  removeExtraLineBreaks?: boolean;
  storageName?: string;
  trimContent?: string;
  trimLeading?: boolean;
  trimNonBreakingSpaces?: boolean;
  trimSpaceBetweenWordTo1?: boolean;
  trimTrailing?: boolean;

  constructor(name: string, range: string, worksheet: string, opts: TrimCharacterInRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.name = name;
    this.range = range;
    this.worksheet = worksheet;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.removeAllLineBreaks = opts.removeAllLineBreaks;
    this.removeExtraLineBreaks = opts.removeExtraLineBreaks;
    this.storageName = opts.storageName;
    this.trimContent = opts.trimContent;
    this.trimLeading = opts.trimLeading;
    this.trimNonBreakingSpaces = opts.trimNonBreakingSpaces;
    this.trimSpaceBetweenWordTo1 = opts.trimSpaceBetweenWordTo1;
    this.trimTrailing = opts.trimTrailing;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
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
      throw new Error('TrimCharacterInRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/trim';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{range}', encodeURIComponent(String(this.range ?? '')));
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
