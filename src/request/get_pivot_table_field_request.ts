// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetPivotTableFieldRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotField
 */
export interface GetPivotTableFieldRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetPivotTableFieldRequest extends RequestOption {
  name: string;
  pivotFieldIndex: number;
  pivotFieldType: string;
  pivotTableIndex: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, pivotFieldIndex: number, pivotFieldType: string, pivotTableIndex: number, sheetName: string, opts: GetPivotTableFieldRequestOptions = {}) {
    super();
    this.name = name;
    this.pivotFieldIndex = pivotFieldIndex;
    this.pivotFieldType = pivotFieldType;
    this.pivotTableIndex = pivotTableIndex;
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
      throw new Error('GetPivotTableFieldRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotField';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['pivotFieldIndex'] = String(this.pivotFieldIndex ?? '');
    query['pivotFieldType'] = String(this.pivotFieldType ?? '');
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
