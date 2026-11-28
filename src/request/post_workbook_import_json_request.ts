// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ImportJsonRequest from '../model/import_json_request.js';

/**
 * PostWorkbookImportJsonRequest - POST /v3.0/cells/{name}/importjson
 */
export interface PostWorkbookImportJsonRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The folder where the file is situated. */
  folder?: string;
  /** Path to save the result. If it's a single file, the `outPath` should encompass both the filename and extension. In the case of multiple files, the `outPath` should only include the folder. */
  outPath?: string;
  /** The storage name where the output file is situated. */
  outStorageName?: string;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookImportJsonRequest extends RequestOption {
  importJsonRequest: ImportJsonRequest;
  name: string;
  checkExcelRestriction?: boolean;
  folder?: string;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;
  storageName?: string;

  constructor(importJsonRequest: ImportJsonRequest, name: string, opts: PostWorkbookImportJsonRequestOptions = {}) {
    super();
    this.importJsonRequest = importJsonRequest;
    this.name = name;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.folder = opts.folder;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.importJsonRequest === undefined || this.importJsonRequest === null) {
      missing.push('importJsonRequest');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbookImportJsonRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/importjson';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.importJsonRequest === undefined || this.importJsonRequest === null) {
      return null;
    }
    return toJSONValue(this.importJsonRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
