// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type RangeSortRequest from '../model/range_sort_request.js';

/**
 * PostWorksheetCellsRangeSortRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/ranges/sort
 */
export interface PostWorksheetCellsRangeSortRequestOptions {
  /** Original workbook folder. */
  folder?: string;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetCellsRangeSortRequest extends RequestOption {
  name: string;
  rangeSortRequest: RangeSortRequest;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, rangeSortRequest: RangeSortRequest, sheetName: string, opts: PostWorksheetCellsRangeSortRequestOptions = {}) {
    super();
    this.name = name;
    this.rangeSortRequest = rangeSortRequest;
    this.sheetName = sheetName;
    this.folder = opts.folder;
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
    if (this.rangeSortRequest === undefined || this.rangeSortRequest === null) {
      missing.push('rangeSortRequest');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetCellsRangeSortRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges/sort';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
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
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.rangeSortRequest === undefined || this.rangeSortRequest === null) {
      return null;
    }
    return toJSONValue(this.rangeSortRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
