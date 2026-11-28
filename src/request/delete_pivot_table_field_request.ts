// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type PivotTableFieldRequest from '../model/pivot_table_field_request.js';

/**
 * DeletePivotTableFieldRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotField
 */
export interface DeletePivotTableFieldRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeletePivotTableFieldRequest extends RequestOption {
  name: string;
  pivotFieldType: string;
  pivotTableFieldRequest: PivotTableFieldRequest;
  pivotTableIndex: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, pivotFieldType: string, pivotTableFieldRequest: PivotTableFieldRequest, pivotTableIndex: number, sheetName: string, opts: DeletePivotTableFieldRequestOptions = {}) {
    super();
    this.name = name;
    this.pivotFieldType = pivotFieldType;
    this.pivotTableFieldRequest = pivotTableFieldRequest;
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
    if (this.pivotFieldType === undefined || this.pivotFieldType === null) {
      missing.push('pivotFieldType');
    }
    if (this.pivotTableFieldRequest === undefined || this.pivotTableFieldRequest === null) {
      missing.push('pivotTableFieldRequest');
    }
    if (this.pivotTableIndex === undefined || this.pivotTableIndex === null) {
      missing.push('pivotTableIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('DeletePivotTableFieldRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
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
    if (this.pivotTableFieldRequest === undefined || this.pivotTableFieldRequest === null) {
      return null;
    }
    return toJSONValue(this.pivotTableFieldRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
