// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ImportOption from '../model/import_option.js';

/**
 * PostImportDataRequest - POST /v3.0/cells/{name}/importdata
 */
export interface PostImportDataRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Import option. They are include of ImportCSVDataOption, ImportBatchDataOption, ImportPictureOption, ImportStringArrayOption, Import2DimensionStringArrayOption, and so on. */
  importOption?: ImportOption;
  /** The regional settings for workbook. */
  region?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostImportDataRequest extends RequestOption {
  name: string;
  folder?: string;
  fontsLocation?: string;
  importOption?: ImportOption;
  region?: string;
  storageName?: string;

  constructor(name: string, opts: PostImportDataRequestOptions = {}) {
    super();
    this.name = name;
    this.folder = opts.folder;
    this.fontsLocation = opts.fontsLocation;
    this.importOption = opts.importOption;
    this.region = opts.region;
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
      throw new Error('PostImportDataRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/importdata';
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
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['FontsLocation'] = String(this.fontsLocation);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.importOption === undefined || this.importOption === null) {
      return null;
    }
    return toJSONValue(this.importOption);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
