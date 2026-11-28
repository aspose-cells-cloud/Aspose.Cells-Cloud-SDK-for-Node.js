// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostCopyWorksheetColumnsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/copy
 */
export interface PostCopyWorksheetColumnsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The destination worksheet name. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostCopyWorksheetColumnsRequest extends RequestOption {
  columnNumber: number;
  destinationColumnIndex: number;
  name: string;
  sheetName: string;
  sourceColumnIndex: number;
  folder?: string;
  storageName?: string;
  worksheet?: string;

  constructor(columnNumber: number, destinationColumnIndex: number, name: string, sheetName: string, sourceColumnIndex: number, opts: PostCopyWorksheetColumnsRequestOptions = {}) {
    super();
    this.columnNumber = columnNumber;
    this.destinationColumnIndex = destinationColumnIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.sourceColumnIndex = sourceColumnIndex;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.columnNumber === undefined || this.columnNumber === null) {
      missing.push('columnNumber');
    }
    if (this.destinationColumnIndex === undefined || this.destinationColumnIndex === null) {
      missing.push('destinationColumnIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.sourceColumnIndex === undefined || this.sourceColumnIndex === null) {
      missing.push('sourceColumnIndex');
    }
    if (missing.length > 0) {
      throw new Error('PostCopyWorksheetColumnsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/copy';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['sourceColumnIndex'] = String(this.sourceColumnIndex ?? '');
    query['destinationColumnIndex'] = String(this.destinationColumnIndex ?? '');
    query['columnNumber'] = String(this.columnNumber ?? '');
    if (this.worksheet !== undefined && this.worksheet !== null && this.worksheet !== '') {
      query['worksheet'] = String(this.worksheet);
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
