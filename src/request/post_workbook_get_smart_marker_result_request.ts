// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostWorkbookGetSmartMarkerResultRequest - POST /v3.0/cells/{name}/smartmarker
 */
export interface PostWorkbookGetSmartMarkerResultRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The path to save result */
  outPath?: string;
  /** The storage name where the result file is situated. */
  outStorageName?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The xml file full path, if empty the data is read from request body. */
  xmlFile?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookGetSmartMarkerResultRequest extends RequestOption {
  name: string;
  folder?: string;
  outPath?: string;
  outStorageName?: string;
  storageName?: string;
  xmlFile?: string;

  constructor(name: string, opts: PostWorkbookGetSmartMarkerResultRequestOptions = {}) {
    super();
    this.name = name;
    this.folder = opts.folder;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.storageName = opts.storageName;
    this.xmlFile = opts.xmlFile;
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
      throw new Error('PostWorkbookGetSmartMarkerResultRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/smartmarker';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.xmlFile !== undefined && this.xmlFile !== null && this.xmlFile !== '') {
      query['xmlFile'] = String(this.xmlFile);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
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
