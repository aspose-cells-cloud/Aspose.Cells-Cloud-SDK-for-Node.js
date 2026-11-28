// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * RemoveCharactersInRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/remove/characters
 */
export interface RemoveCharactersInRemoteSpreadsheetRequestOptions {
  /** Affects `Substring` mode and `CustomChars` when enabled. */
  caseSensitive?: boolean;
  /** Specify the character sets. */
  characterSets?: string;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Specify the remove custom value. */
  removeCustomValue?: string;
  /** Specify the removal of text method type. */
  removeTextMethod?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class RemoveCharactersInRemoteSpreadsheetRequest extends RequestOption {
  name: string;
  range: string;
  worksheet: string;
  caseSensitive?: boolean;
  characterSets?: string;
  folder?: string;
  password?: string;
  region?: string;
  removeCustomValue?: string;
  removeTextMethod?: string;
  storageName?: string;

  constructor(name: string, range: string, worksheet: string, opts: RemoveCharactersInRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.name = name;
    this.range = range;
    this.worksheet = worksheet;
    this.caseSensitive = opts.caseSensitive;
    this.characterSets = opts.characterSets;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.removeCustomValue = opts.removeCustomValue;
    this.removeTextMethod = opts.removeTextMethod;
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
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('RemoveCharactersInRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/remove/characters';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{range}', encodeURIComponent(String(this.range ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.removeTextMethod !== undefined && this.removeTextMethod !== null && this.removeTextMethod !== '') {
      query['removeTextMethod'] = String(this.removeTextMethod);
    }
    if (this.characterSets !== undefined && this.characterSets !== null && this.characterSets !== '') {
      query['characterSets'] = String(this.characterSets);
    }
    if (this.removeCustomValue !== undefined && this.removeCustomValue !== null && this.removeCustomValue !== '') {
      query['removeCustomValue'] = String(this.removeCustomValue);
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
