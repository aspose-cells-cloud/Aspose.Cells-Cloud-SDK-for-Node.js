// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ConvertTextInRemoteSpreadsheetRequest - PUT /v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/convert/text
 */
export interface ConvertTextInRemoteSpreadsheetRequestOptions {
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  folder?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Indicates the source characters. */
  sourceCharacters?: string;
  /** (Optional) The name of the storage if using custom cloud storage. Use default storage if omitted. */
  storageName?: string;
  /** Indicates the target characters. */
  targetCharacters?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ConvertTextInRemoteSpreadsheetRequest extends RequestOption {
  convertTextType: string;
  name: string;
  range: string;
  worksheet: string;
  folder?: string;
  password?: string;
  region?: string;
  sourceCharacters?: string;
  storageName?: string;
  targetCharacters?: string;

  constructor(convertTextType: string, name: string, range: string, worksheet: string, opts: ConvertTextInRemoteSpreadsheetRequestOptions = {}) {
    super();
    this.convertTextType = convertTextType;
    this.name = name;
    this.range = range;
    this.worksheet = worksheet;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.sourceCharacters = opts.sourceCharacters;
    this.storageName = opts.storageName;
    this.targetCharacters = opts.targetCharacters;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.convertTextType === undefined || this.convertTextType === null) {
      missing.push('convertTextType');
    }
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
      throw new Error('ConvertTextInRemoteSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/{name}/worksheets/{worksheet}/range/{range}/content/convert/text';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{worksheet}', encodeURIComponent(String(this.worksheet ?? '')));
    path = path.replace('{range}', encodeURIComponent(String(this.range ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['convertTextType'] = String(this.convertTextType ?? '');
    if (this.sourceCharacters !== undefined && this.sourceCharacters !== null && this.sourceCharacters !== '') {
      query['sourceCharacters'] = String(this.sourceCharacters);
    }
    if (this.targetCharacters !== undefined && this.targetCharacters !== null && this.targetCharacters !== '') {
      query['targetCharacters'] = String(this.targetCharacters);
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
