// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorkbookSplitRequest - POST /v3.0/cells/{name}/split
 */
export interface PostWorkbookSplitRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Split format. */
  format?: string;
  /** Start worksheet index. */
  from?: number;
  /** Image horizontal resolution. */
  horizontalResolution?: number;
  outFolder?: string;
  outStorageName?: string;
  /** rule name : sheetname newguid */
  splitNameRule?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** End worksheet index. */
  to?: number;
  /** Image vertical resolution. */
  verticalResolution?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookSplitRequest extends RequestOption {
  name: string;
  folder?: string;
  format?: string;
  from?: number;
  horizontalResolution?: number;
  outFolder?: string;
  outStorageName?: string;
  splitNameRule?: string;
  storageName?: string;
  to?: number;
  verticalResolution?: number;

  constructor(name: string, opts: PostWorkbookSplitRequestOptions = {}) {
    super();
    this.name = name;
    this.folder = opts.folder;
    this.format = opts.format;
    this.from = opts.from;
    this.horizontalResolution = opts.horizontalResolution;
    this.outFolder = opts.outFolder;
    this.outStorageName = opts.outStorageName;
    this.splitNameRule = opts.splitNameRule;
    this.storageName = opts.storageName;
    this.to = opts.to;
    this.verticalResolution = opts.verticalResolution;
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
      throw new Error('PostWorkbookSplitRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/split';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.format !== undefined && this.format !== null && this.format !== '') {
      query['format'] = String(this.format);
    }
    if (this.outFolder !== undefined && this.outFolder !== null && this.outFolder !== '') {
      query['outFolder'] = String(this.outFolder);
    }
    if (this.from !== undefined && this.from !== null) {
      query['from'] = String(this.from);
    }
    if (this.to !== undefined && this.to !== null) {
      query['to'] = String(this.to);
    }
    if (this.horizontalResolution !== undefined && this.horizontalResolution !== null) {
      query['horizontalResolution'] = String(this.horizontalResolution);
    }
    if (this.verticalResolution !== undefined && this.verticalResolution !== null) {
      query['verticalResolution'] = String(this.verticalResolution);
    }
    if (this.splitNameRule !== undefined && this.splitNameRule !== null && this.splitNameRule !== '') {
      query['splitNameRule'] = String(this.splitNameRule);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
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
