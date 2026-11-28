// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostAutofitWorkbookRowsRequest - POST /v3.0/cells/{name}/autofitrows
 */
export interface PostAutofitWorkbookRowsRequestOptions {
  /** End row. */
  endRow?: number;
  /** First column index. */
  firstColumn?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** Last column index. */
  lastColumn?: number;
  /** Only auto. */
  onlyAuto?: boolean;
  /** Start row. */
  startRow?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostAutofitWorkbookRowsRequest extends RequestOption {
  name: string;
  endRow?: number;
  firstColumn?: number;
  folder?: string;
  lastColumn?: number;
  onlyAuto?: boolean;
  startRow?: number;
  storageName?: string;

  constructor(name: string, opts: PostAutofitWorkbookRowsRequestOptions = {}) {
    super();
    this.name = name;
    this.endRow = opts.endRow;
    this.firstColumn = opts.firstColumn;
    this.folder = opts.folder;
    this.lastColumn = opts.lastColumn;
    this.onlyAuto = opts.onlyAuto;
    this.startRow = opts.startRow;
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
      throw new Error('PostAutofitWorkbookRowsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/autofitrows';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.startRow !== undefined && this.startRow !== null) {
      query['startRow'] = String(this.startRow);
    }
    if (this.endRow !== undefined && this.endRow !== null) {
      query['endRow'] = String(this.endRow);
    }
    if (this.onlyAuto !== undefined && this.onlyAuto !== null) {
      query['onlyAuto'] = String(this.onlyAuto);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.firstColumn !== undefined && this.firstColumn !== null) {
      query['firstColumn'] = String(this.firstColumn);
    }
    if (this.lastColumn !== undefined && this.lastColumn !== null) {
      query['lastColumn'] = String(this.lastColumn);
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
