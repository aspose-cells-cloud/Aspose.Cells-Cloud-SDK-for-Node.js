// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type PivotFilter from '../model/pivot_filter.js';

/**
 * PutWorksheetPivotTableFilterRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotFilters
 */
export interface PutWorksheetPivotTableFilterRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Whether the specific PivotTable calculate(true/false). */
  needReCalculate?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetPivotTableFilterRequest extends RequestOption {
  filter: PivotFilter;
  name: string;
  pivotTableIndex: number;
  sheetName: string;
  folder?: string;
  needReCalculate?: boolean;
  storageName?: string;

  constructor(filter: PivotFilter, name: string, pivotTableIndex: number, sheetName: string, opts: PutWorksheetPivotTableFilterRequestOptions = {}) {
    super();
    this.filter = filter;
    this.name = name;
    this.pivotTableIndex = pivotTableIndex;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.needReCalculate = opts.needReCalculate;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.filter === undefined || this.filter === null) {
      missing.push('filter');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.pivotTableIndex === undefined || this.pivotTableIndex === null) {
      missing.push('pivotTableIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetPivotTableFilterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotFilters';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.filter === undefined || this.filter === null) {
      return null;
    }
    return toJSONValue(this.filter);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
