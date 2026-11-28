// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetPictureWithFormatRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/pictures/{pictureNumber}
 */
export interface GetWorksheetPictureWithFormatRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetPictureWithFormatRequest extends RequestOption {
  format: string;
  name: string;
  pictureNumber: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(format: string, name: string, pictureNumber: number, sheetName: string, opts: GetWorksheetPictureWithFormatRequestOptions = {}) {
    super();
    this.format = format;
    this.name = name;
    this.pictureNumber = pictureNumber;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.format === undefined || this.format === null) {
      missing.push('format');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.pictureNumber === undefined || this.pictureNumber === null) {
      missing.push('pictureNumber');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('GetWorksheetPictureWithFormatRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pictures/{pictureNumber}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pictureNumber}', encodeURIComponent(String(this.pictureNumber ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['format'] = String(this.format ?? '');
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
