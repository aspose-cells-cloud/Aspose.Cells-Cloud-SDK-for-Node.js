// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * RemoveCharactersByPositionInRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/remove/characters-by-position
 */
export interface RemoveCharactersByPositionInRemoteSpreadsheetRequestOptions {
  allCharactersAfterText?: string;
  allCharactersBeforeText?: string;
  caseSensitive?: boolean;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  theFirstNCharacters?: number;
  theLastNCharacters?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class RemoveCharactersByPositionInRemoteSpreadsheetRequest extends RequestOption {
  name: string;
  range: string;
  worksheet: string;
  allCharactersAfterText?: string;
  allCharactersBeforeText?: string;
  caseSensitive?: boolean;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;
  theFirstNCharacters?: number;
  theLastNCharacters?: number;

  constructor(name: string, range: string, worksheet: string, opts: RemoveCharactersByPositionInRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.name = name;
    this.range = range;
    this.worksheet = worksheet;
    this.allCharactersAfterText = opts.allCharactersAfterText;
    this.allCharactersBeforeText = opts.allCharactersBeforeText;
    this.caseSensitive = opts.caseSensitive;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    this.theFirstNCharacters = opts.theFirstNCharacters;
    this.theLastNCharacters = opts.theLastNCharacters;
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
      throw new Error('RemoveCharactersByPositionInRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/remove/characters-by-position';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{range}', encodeURIComponent(String(this.range ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.theFirstNCharacters !== undefined && this.theFirstNCharacters !== null) {
      query['theFirstNCharacters'] = String(this.theFirstNCharacters);
    }
    if (this.theLastNCharacters !== undefined && this.theLastNCharacters !== null) {
      query['theLastNCharacters'] = String(this.theLastNCharacters);
    }
    if (this.allCharactersBeforeText !== undefined && this.allCharactersBeforeText !== null && this.allCharactersBeforeText !== '') {
      query['allCharactersBeforeText'] = String(this.allCharactersBeforeText);
    }
    if (this.allCharactersAfterText !== undefined && this.allCharactersAfterText !== null && this.allCharactersAfterText !== '') {
      query['allCharactersAfterText'] = String(this.allCharactersAfterText);
    }
    if (this.caseSensitive !== undefined && this.caseSensitive !== null) {
      query['caseSensitive'] = String(this.caseSensitive);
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
