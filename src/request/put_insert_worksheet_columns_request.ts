// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutInsertWorksheetColumnsRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/{columnIndex}
 */
export interface PutInsertWorksheetColumnsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Indicates if references in other worksheets will be updated. */
  updateReference?: boolean;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutInsertWorksheetColumnsRequest extends RequestOption {
  columnIndex: number;
  columns: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;
  updateReference?: boolean;

  constructor(columnIndex: number, columns: number, name: string, sheetName: string, opts: PutInsertWorksheetColumnsRequestOptions = {}) {
    super();
    this.columnIndex = columnIndex;
    this.columns = columns;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    this.updateReference = opts.updateReference;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.columnIndex === undefined || this.columnIndex === null) {
      missing.push('columnIndex');
    }
    if (this.columns === undefined || this.columns === null) {
      missing.push('columns');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutInsertWorksheetColumnsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/{columnIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{columnIndex}', encodeURIComponent(String(this.columnIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['columns'] = String(this.columns ?? '');
    if (this.updateReference !== undefined && this.updateReference !== null) {
      query['updateReference'] = String(this.updateReference);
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
