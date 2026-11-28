// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataFill from '../model/data_fill.js';

/**
 * PostWorkbookDataFillRequest - POST /v3.0/cells/{name}/datafill
 */
export interface PostWorkbookDataFillRequestOptions {
  checkExcelRestriction?: boolean;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookDataFillRequest extends RequestOption {
  dataFill: DataFill;
  name: string;
  checkExcelRestriction?: boolean;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;

  constructor(dataFill: DataFill, name: string, opts: PostWorkbookDataFillRequestOptions = {}) {
    super();
    this.dataFill = dataFill;
    this.name = name;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.folder = opts.folder;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataFill === undefined || this.dataFill === null) {
      missing.push('dataFill');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbookDataFillRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/datafill';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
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
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.dataFill === undefined || this.dataFill === null) {
      return null;
    }
    return toJSONValue(this.dataFill);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
