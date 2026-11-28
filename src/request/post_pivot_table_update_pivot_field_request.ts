// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type PivotField from '../model/pivot_field.js';

/**
 * PostPivotTableUpdatePivotFieldRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotFields/{pivotFieldIndex}
 */
export interface PostPivotTableUpdatePivotFieldRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Whether the specific PivotTable calculate(true/false). */
  needReCalculate?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostPivotTableUpdatePivotFieldRequest extends RequestOption {
  name: string;
  pivotField: PivotField;
  pivotFieldIndex: number;
  pivotFieldType: string;
  pivotTableIndex: number;
  sheetName: string;
  folder?: string;
  needReCalculate?: boolean;
  storageName?: string;

  constructor(name: string, pivotField: PivotField, pivotFieldIndex: number, pivotFieldType: string, pivotTableIndex: number, sheetName: string, opts: PostPivotTableUpdatePivotFieldRequestOptions = {}) {
    super();
    this.name = name;
    this.pivotField = pivotField;
    this.pivotFieldIndex = pivotFieldIndex;
    this.pivotFieldType = pivotFieldType;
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
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.pivotField === undefined || this.pivotField === null) {
      missing.push('pivotField');
    }
    if (this.pivotFieldIndex === undefined || this.pivotFieldIndex === null) {
      missing.push('pivotFieldIndex');
    }
    if (this.pivotFieldType === undefined || this.pivotFieldType === null) {
      missing.push('pivotFieldType');
    }
    if (this.pivotTableIndex === undefined || this.pivotTableIndex === null) {
      missing.push('pivotTableIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostPivotTableUpdatePivotFieldRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotFields/{pivotFieldIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    path = path.replace('{pivotFieldIndex}', encodeURIComponent(String(this.pivotFieldIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['pivotFieldType'] = String(this.pivotFieldType ?? '');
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
    if (this.pivotField === undefined || this.pivotField === null) {
      return null;
    }
    return toJSONValue(this.pivotField);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
