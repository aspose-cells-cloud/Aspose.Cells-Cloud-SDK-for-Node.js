// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteWorksheetPivotTableFilterRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotFilters/{fieldIndex}
 */
export interface DeleteWorksheetPivotTableFilterRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Whether the specific PivotTable calculate(true/false). */
  needReCalculate?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteWorksheetPivotTableFilterRequest extends RequestOption {
  fieldIndex: number;
  name: string;
  pivotTableIndex: number;
  sheetName: string;
  folder?: string;
  needReCalculate?: boolean;
  storageName?: string;

  constructor(fieldIndex: number, name: string, pivotTableIndex: number, sheetName: string, opts: DeleteWorksheetPivotTableFilterRequestOptions = {}) {
    super();
    this.fieldIndex = fieldIndex;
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
    if (this.fieldIndex === undefined || this.fieldIndex === null) {
      missing.push('fieldIndex');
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
      throw new Error('DeleteWorksheetPivotTableFilterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotFilters/{fieldIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    path = path.replace('{fieldIndex}', encodeURIComponent(String(this.fieldIndex ?? '')));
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
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
