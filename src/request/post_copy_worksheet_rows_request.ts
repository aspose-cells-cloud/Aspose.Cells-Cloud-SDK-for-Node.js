// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostCopyWorksheetRowsRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/copy
 */
export interface PostCopyWorksheetRowsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The worksheet name. */
  worksheet?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostCopyWorksheetRowsRequest extends RequestOption {
  destinationRowIndex: number;
  name: string;
  rowNumber: number;
  sheetName: string;
  sourceRowIndex: number;
  folder?: string;
  storageName?: string;
  worksheet?: string;

  constructor(destinationRowIndex: number, name: string, rowNumber: number, sheetName: string, sourceRowIndex: number, opts: PostCopyWorksheetRowsRequestOptions = {}) {
    super();
    this.destinationRowIndex = destinationRowIndex;
    this.name = name;
    this.rowNumber = rowNumber;
    this.sheetName = sheetName;
    this.sourceRowIndex = sourceRowIndex;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    this.worksheet = opts.worksheet;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.destinationRowIndex === undefined || this.destinationRowIndex === null) {
      missing.push('destinationRowIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.rowNumber === undefined || this.rowNumber === null) {
      missing.push('rowNumber');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.sourceRowIndex === undefined || this.sourceRowIndex === null) {
      missing.push('sourceRowIndex');
    }
    if (missing.length > 0) {
      throw new Error('PostCopyWorksheetRowsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/rows/copy';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['sourceRowIndex'] = String(this.sourceRowIndex ?? '');
    query['destinationRowIndex'] = String(this.destinationRowIndex ?? '');
    query['rowNumber'] = String(this.rowNumber ?? '');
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
