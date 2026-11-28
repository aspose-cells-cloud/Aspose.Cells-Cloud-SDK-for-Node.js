// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostHeaderRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pagesetup/header
 */
export interface PostHeaderRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostHeaderRequest extends RequestOption {
  isFirstPage: boolean;
  name: string;
  script: string;
  section: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(isFirstPage: boolean, name: string, script: string, section: number, sheetName: string, opts: PostHeaderRequestOptions = {}) {
    super();
    this.isFirstPage = isFirstPage;
    this.name = name;
    this.script = script;
    this.section = section;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.isFirstPage === undefined || this.isFirstPage === null) {
      missing.push('isFirstPage');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.script === undefined || this.script === null) {
      missing.push('script');
    }
    if (this.section === undefined || this.section === null) {
      missing.push('section');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostHeaderRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pagesetup/header';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['section'] = String(this.section ?? '');
    query['script'] = String(this.script ?? '');
    query['isFirstPage'] = String(this.isFirstPage ?? '');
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
