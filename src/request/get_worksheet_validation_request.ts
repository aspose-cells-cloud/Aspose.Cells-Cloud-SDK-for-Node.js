// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetValidationRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/validations/{validationIndex}
 */
export interface GetWorksheetValidationRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetValidationRequest extends RequestOption {
  name: string;
  sheetName: string;
  validationIndex: number;
  folder?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, validationIndex: number, opts: GetWorksheetValidationRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.validationIndex = validationIndex;
    this.folder = opts.folder;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.validationIndex === undefined || this.validationIndex === null) {
      missing.push('validationIndex');
    }
    if (missing.length > 0) {
      throw new Error('GetWorksheetValidationRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/validations/{validationIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{validationIndex}', encodeURIComponent(String(this.validationIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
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
