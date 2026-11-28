// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorkbookBackgroundRequest - PUT /v3.0/cells/{name}/background
 */
export interface PutWorkbookBackgroundRequestOptions {
  /** File to upload */
  file?: any;
  /** The folder where the file is situated. */
  folder?: string;
  imageAdaptOption?: string;
  /** The picture full path. */
  picPath?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorkbookBackgroundRequest extends RequestOption {
  name: string;
  file?: any;
  folder?: string;
  imageAdaptOption?: string;
  picPath?: string;
  storageName?: string;

  constructor(name: string, opts: PutWorkbookBackgroundRequestOptions = {}) {
    super();
    this.name = name;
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
    if (missing.length > 0) {
      throw new Error('PutWorkbookBackgroundRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/background';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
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
