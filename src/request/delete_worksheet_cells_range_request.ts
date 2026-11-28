// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteWorksheetCellsRangeRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/ranges
 */
export interface DeleteWorksheetCellsRangeRequestOptions {
  /** Original workbook folder. */
  folder?: string;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteWorksheetCellsRangeRequest extends RequestOption {
  name: string;
  range: string;
  sheetName: string;
  shift: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, range: string, sheetName: string, shift: string, opts: DeleteWorksheetCellsRangeRequestOptions = {}) {
    super();
    this.name = name;
    this.range = range;
    this.sheetName = sheetName;
    this.shift = shift;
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
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.shift === undefined || this.shift === null) {
      missing.push('shift');
    }
    if (missing.length > 0) {
      throw new Error('DeleteWorksheetCellsRangeRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['range'] = String(this.range ?? '');
    query['shift'] = String(this.shift ?? '');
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
