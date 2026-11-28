// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetBackgroundRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/background
 */
export interface PutWorksheetBackgroundRequestOptions {
  /** File to upload */
  file?: any;
  /** The folder where the file is situated. */
  folder?: string;
  imageAdaptOption?: string;
  /** picture full filename. */
  picPath?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetBackgroundRequest extends RequestOption {
  name: string;
  sheetName: string;
  file?: any;
  folder?: string;
  imageAdaptOption?: string;
  picPath?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, opts: PutWorksheetBackgroundRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.file = opts.file;
    this.folder = opts.folder;
    this.imageAdaptOption = opts.imageAdaptOption;
    this.picPath = opts.picPath;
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
    if (missing.length > 0) {
      throw new Error('PutWorksheetBackgroundRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/background';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.picPath !== undefined && this.picPath !== null && this.picPath !== '') {
      query['picPath'] = String(this.picPath);
    }
    if (this.imageAdaptOption !== undefined && this.imageAdaptOption !== null && this.imageAdaptOption !== '') {
      query['imageAdaptOption'] = String(this.imageAdaptOption);
    }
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
    return { 'Content-Type': 'multipart/form-data' };
  }

  getJsonBody(): unknown {
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    const form: Record<string, unknown> = {};
    if (this.file !== undefined && this.file !== null) {
      form['File'] = this.file;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
