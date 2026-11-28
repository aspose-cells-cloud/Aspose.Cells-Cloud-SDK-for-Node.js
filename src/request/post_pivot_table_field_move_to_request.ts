// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostPivotTableFieldMoveToRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotField/Move
 */
export interface PostPivotTableFieldMoveToRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostPivotTableFieldMoveToRequest extends RequestOption {
  fieldIndex: number;
  from: string;
  name: string;
  pivotTableIndex: number;
  sheetName: string;
  to: string;
  folder?: string;
  storageName?: string;

  constructor(fieldIndex: number, from: string, name: string, pivotTableIndex: number, sheetName: string, to: string, opts: PostPivotTableFieldMoveToRequestOptions = {}) {
    super();
    this.fieldIndex = fieldIndex;
    this.from = from;
    this.name = name;
    this.pivotTableIndex = pivotTableIndex;
    this.sheetName = sheetName;
    this.to = to;
    this.folder = opts.folder;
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
    if (this.from === undefined || this.from === null) {
      missing.push('from');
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
    if (this.to === undefined || this.to === null) {
      missing.push('to');
    }
    if (missing.length > 0) {
      throw new Error('PostPivotTableFieldMoveToRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables/{pivotTableIndex}/PivotField/Move';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pivotTableIndex}', encodeURIComponent(String(this.pivotTableIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['fieldIndex'] = String(this.fieldIndex ?? '');
    query['from'] = String(this.from ?? '');
    query['to'] = String(this.to ?? '');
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
