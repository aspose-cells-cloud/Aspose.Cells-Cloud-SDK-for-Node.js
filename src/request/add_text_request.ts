// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * AddTextRequest - PUT /v4.0/cells/content/add/text
 */
export interface AddTextRequestOptions {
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
  /** Indicates selecting the specific position to add text based on the content of the text. */
  selectText?: string;
  /** Indicates skip empty cells. */
  skipEmptyCells?: boolean;
  /** Specify the worksheet of spreadsheet. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class AddTextRequest extends RequestOption {
  position: string;
  spreadsheet: any;
  text: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  range?: string;
  region?: string;
  selectText?: string;
  skipEmptyCells?: boolean;
  worksheet?: string;

  constructor(position: string, spreadsheet: any, text: string, opts: AddTextRequestOptions = {}) {
    super();
    this.position = position;
    this.spreadsheet = spreadsheet;
    this.text = text;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.range = opts.range;
    this.region = opts.region;
    this.selectText = opts.selectText;
    this.skipEmptyCells = opts.skipEmptyCells;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.position === undefined || this.position === null) {
      missing.push('position');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.text === undefined || this.text === null) {
      missing.push('text');
    }
    if (missing.length > 0) {
      throw new Error('AddTextRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/content/add/text';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['text'] = String(this.text ?? '');
    query['position'] = String(this.position ?? '');
    if (this.selectText !== undefined && this.selectText !== null && this.selectText !== '') {
      query['selectText'] = String(this.selectText);
    }
    if (this.skipEmptyCells !== undefined && this.skipEmptyCells !== null) {
      query['skipEmptyCells'] = String(this.skipEmptyCells);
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
