// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Range from '../model/range.js';

/**
 * PostWorksheetCellsRangeValueRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/ranges/value
 */
export interface PostWorksheetCellsRangeValueRequestOptions {
  /** Original workbook folder. */
  folder?: string;
  /** True: converted to other data type if appropriate. */
  isConverted?: boolean;
  /** True: set the number format to cell's style when converting to other data type. */
  setStyle?: boolean;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetCellsRangeValueRequest extends RequestOption {
  name: string;
  range: Range;
  sheetName: string;
  value: string;
  folder?: string;
  isConverted?: boolean;
  setStyle?: boolean;
  storageName?: string;

  constructor(name: string, range: Range, sheetName: string, value: string, opts: PostWorksheetCellsRangeValueRequestOptions = {}) {
    super();
    this.name = name;
    this.range = range;
    this.sheetName = sheetName;
    this.value = value;
    this.folder = opts.folder;
    this.isConverted = opts.isConverted;
    this.setStyle = opts.setStyle;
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
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.value === undefined || this.value === null) {
      missing.push('Value');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetCellsRangeValueRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges/value';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['Value'] = String(this.value ?? '');
    if (this.isConverted !== undefined && this.isConverted !== null) {
      query['isConverted'] = String(this.isConverted);
    }
    if (this.setStyle !== undefined && this.setStyle !== null) {
      query['setStyle'] = String(this.setStyle);
    }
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
    if (this.range === undefined || this.range === null) {
      return null;
    }
    return toJSONValue(this.range);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
