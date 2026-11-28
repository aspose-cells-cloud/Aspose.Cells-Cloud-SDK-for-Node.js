// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type RangeSetOutlineBorderRequest from '../model/range_set_outline_border_request.js';

/**
 * PostWorksheetCellsRangeOutlineBorderRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/ranges/outlineBorder
 */
export interface PostWorksheetCellsRangeOutlineBorderRequestOptions {
  /** Original workbook folder. */
  folder?: string;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetCellsRangeOutlineBorderRequest extends RequestOption {
  name: string;
  rangeOperate: RangeSetOutlineBorderRequest;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, rangeOperate: RangeSetOutlineBorderRequest, sheetName: string, opts: PostWorksheetCellsRangeOutlineBorderRequestOptions = {}) {
    super();
    this.name = name;
    this.rangeOperate = rangeOperate;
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
    if (this.rangeOperate === undefined || this.rangeOperate === null) {
      missing.push('rangeOperate');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetCellsRangeOutlineBorderRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges/outlineBorder';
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
    if (this.rangeOperate === undefined || this.rangeOperate === null) {
      return null;
    }
    return toJSONValue(this.rangeOperate);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
