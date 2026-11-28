// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Range from '../model/range.js';

/**
 * PostWorksheetCellsRangeMoveToRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/ranges/moveto
 */
export interface PostWorksheetCellsRangeMoveToRequestOptions {
  /** Original workbook folder. */
  folder?: string;
  /** Storage name. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetCellsRangeMoveToRequest extends RequestOption {
  destColumn: number;
  destRow: number;
  name: string;
  range: Range;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(destColumn: number, destRow: number, name: string, range: Range, sheetName: string, opts: PostWorksheetCellsRangeMoveToRequestOptions = {}) {
    super();
    this.destColumn = destColumn;
    this.destRow = destRow;
    this.name = name;
    this.range = range;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.destColumn === undefined || this.destColumn === null) {
      missing.push('destColumn');
    }
    if (this.destRow === undefined || this.destRow === null) {
      missing.push('destRow');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetCellsRangeMoveToRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/ranges/moveto';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['destRow'] = String(this.destRow ?? '');
    query['destColumn'] = String(this.destColumn ?? '');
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
    if (this.range === undefined || this.range === null) {
      return null;
    }
    return toJSONValue(this.range);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
