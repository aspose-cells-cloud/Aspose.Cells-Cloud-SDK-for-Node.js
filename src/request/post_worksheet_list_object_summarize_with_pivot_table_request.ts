// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CreatePivotTableRequest from '../model/create_pivot_table_request.js';

/**
 * PostWorksheetListObjectSummarizeWithPivotTableRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listObjectIndex}/SummarizeWithPivotTable
 */
export interface PostWorksheetListObjectSummarizeWithPivotTableRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetListObjectSummarizeWithPivotTableRequest extends RequestOption {
  createPivotTableRequest: CreatePivotTableRequest;
  destsheetName: string;
  listObjectIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(createPivotTableRequest: CreatePivotTableRequest, destsheetName: string, listObjectIndex: number, name: string, sheetName: string, opts: PostWorksheetListObjectSummarizeWithPivotTableRequestOptions = {}) {
    super();
    this.createPivotTableRequest = createPivotTableRequest;
    this.destsheetName = destsheetName;
    this.listObjectIndex = listObjectIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.createPivotTableRequest === undefined || this.createPivotTableRequest === null) {
      missing.push('createPivotTableRequest');
    }
    if (this.destsheetName === undefined || this.destsheetName === null) {
      missing.push('destsheetName');
    }
    if (this.listObjectIndex === undefined || this.listObjectIndex === null) {
      missing.push('listObjectIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetListObjectSummarizeWithPivotTableRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listObjectIndex}/SummarizeWithPivotTable';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{listObjectIndex}', encodeURIComponent(String(this.listObjectIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['destsheetName'] = String(this.destsheetName ?? '');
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
    if (this.createPivotTableRequest === undefined || this.createPivotTableRequest === null) {
      return null;
    }
    return toJSONValue(this.createPivotTableRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
