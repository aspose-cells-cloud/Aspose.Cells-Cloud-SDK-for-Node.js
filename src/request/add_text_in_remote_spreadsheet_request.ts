// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * AddTextInRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/add/text
 */
export interface AddTextInRemoteSpreadsheetRequestOptions {
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Indicates selecting the specific position to add text based on the content of the text. */
  selectText?: string;
  /** Indicates skip empty cells. */
  skipEmptyCells?: boolean;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class AddTextInRemoteSpreadsheetRequest extends RequestOption {
  name: string;
  position: string;
  range: string;
  text: string;
  worksheet: string;
  folder?: string;
  password?: string;
  region?: string;
  selectText?: string;
  skipEmptyCells?: boolean;
  storageName?: string;

  constructor(name: string, position: string, range: string, text: string, worksheet: string, opts: AddTextInRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.name = name;
    this.position = position;
    this.range = range;
    this.text = text;
    this.worksheet = worksheet;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.selectText = opts.selectText;
    this.skipEmptyCells = opts.skipEmptyCells;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.position === undefined || this.position === null) {
      missing.push('position');
    }
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.text === undefined || this.text === null) {
      missing.push('text');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('AddTextInRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/add/text';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{range}', encodeURIComponent(String(this.range ?? '')));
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
