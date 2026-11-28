// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * RemoveCharactersByPositionRequest - PUT /v4.0/cells/content/remove/characters-by-position
 */
export interface RemoveCharactersByPositionRequestOptions {
  /** Specify using targeted removal options to delete text that is located after certain characters. */
  allCharactersAfterText?: string;
  /** Specify using targeted removal options to delete text that is located before certain characters. */
  allCharactersBeforeText?: string;
  /** Affects `Substring` mode and `CustomChars` when enabled. */
  caseSensitive?: boolean;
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
  /** Specify removing the first n characters from selected cells. */
  theFirstNCharacters?: number;
  /** Specify removing the last n characters from selected cells. */
  theLastNCharacters?: number;
  /** Specify the worksheet of spreadsheet. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class RemoveCharactersByPositionRequest extends RequestOption {
  spreadsheet: any;
  allCharactersAfterText?: string;
  allCharactersBeforeText?: string;
  caseSensitive?: boolean;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  range?: string;
  region?: string;
  theFirstNCharacters?: number;
  theLastNCharacters?: number;
  worksheet?: string;

  constructor(spreadsheet: any, opts: RemoveCharactersByPositionRequestOptions = {}) {
    super();
    this.spreadsheet = spreadsheet;
    this.allCharactersAfterText = opts.allCharactersAfterText;
    this.allCharactersBeforeText = opts.allCharactersBeforeText;
    this.caseSensitive = opts.caseSensitive;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.range = opts.range;
    this.region = opts.region;
    this.theFirstNCharacters = opts.theFirstNCharacters;
    this.theLastNCharacters = opts.theLastNCharacters;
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
      throw new Error('RemoveCharactersByPositionRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/content/remove/characters-by-position';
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
