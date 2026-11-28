// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Style from '../model/style.js';

/**
 * PostPivotTableCellStyleRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/Format
 */
export interface PostPivotTableCellStyleRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Whether the specific PivotTable calculate(true/false). */
  needReCalculate?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostPivotTableCellStyleRequest extends RequestOption {
  column: number;
  name: string;
  pivotTableIndex: number;
  row: number;
  sheetName: string;
  style: Style;
  folder?: string;
  needReCalculate?: boolean;
  storageName?: string;

  constructor(column: number, name: string, pivotTableIndex: number, row: number, sheetName: string, style: Style, opts: PostPivotTableCellStyleRequestOptions = {}) {
    super();
    this.column = column;
    this.name = name;
    this.pivotTableIndex = pivotTableIndex;
    this.row = row;
    this.sheetName = sheetName;
    this.style = style;
    this.folder = opts.folder;
    this.needReCalculate = opts.needReCalculate;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.column === undefined || this.column === null) {
      missing.push('column');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.pivotTableIndex === undefined || this.pivotTableIndex === null) {
      missing.push('pivotTableIndex');
    }
    if (this.row === undefined || this.row === null) {
      missing.push('row');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.style === undefined || this.style === null) {
      missing.push('style');
    }
    if (missing.length > 0) {
      throw new Error('PostPivotTableCellStyleRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/Format';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['column'] = String(this.column ?? '');
    query['row'] = String(this.row ?? '');
    if (this.needReCalculate !== undefined && this.needReCalculate !== null) {
      query['needReCalculate'] = String(this.needReCalculate);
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
    if (this.style === undefined || this.style === null) {
      return null;
    }
    return toJSONValue(this.style);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
