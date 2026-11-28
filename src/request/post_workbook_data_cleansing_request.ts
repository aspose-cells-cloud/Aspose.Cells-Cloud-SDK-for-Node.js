// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataCleansing from '../model/data_cleansing.js';

/**
 * PostWorkbookDataCleansingRequest - POST /v3.0/cells/{name}/datacleansing
 */
export interface PostWorkbookDataCleansingRequestOptions {
  checkExcelRestriction?: boolean;
  /** The folder where the file is situated. */
  folder?: string;
  /** The file password. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookDataCleansingRequest extends RequestOption {
  dataCleansing: DataCleansing;
  name: string;
  checkExcelRestriction?: boolean;
  folder?: string;
  password?: string;
  region?: string;
  storageName?: string;

  constructor(dataCleansing: DataCleansing, name: string, opts: PostWorkbookDataCleansingRequestOptions = {}) {
    super();
    this.dataCleansing = dataCleansing;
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
    if (this.dataCleansing === undefined || this.dataCleansing === null) {
      missing.push('dataCleansing');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbookDataCleansingRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/datacleansing';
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
    if (this.dataCleansing === undefined || this.dataCleansing === null) {
      return null;
    }
    return toJSONValue(this.dataCleansing);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
