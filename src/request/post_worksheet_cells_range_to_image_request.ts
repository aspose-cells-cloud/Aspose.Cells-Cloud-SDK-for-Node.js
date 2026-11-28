// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type RangeConvertRequest from '../model/range_convert_request.js';

/**
 * PostWorksheetCellsRangeToImageRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/ranges/convertToImage
 */
export interface PostWorksheetCellsRangeToImageRequestOptions {
  folder?: string;
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetCellsRangeToImageRequest extends RequestOption {
  name: string;
  rangeConvertRequest: RangeConvertRequest;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, rangeConvertRequest: RangeConvertRequest, sheetName: string, opts: PostWorksheetCellsRangeToImageRequestOptions = {}) {
    super();
    this.name = name;
    this.rangeConvertRequest = rangeConvertRequest;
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
    if (this.rangeConvertRequest === undefined || this.rangeConvertRequest === null) {
      missing.push('rangeConvertRequest');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetCellsRangeToImageRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges/convertToImage';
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
    if (this.rangeConvertRequest === undefined || this.rangeConvertRequest === null) {
      return null;
    }
    return toJSONValue(this.rangeConvertRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
