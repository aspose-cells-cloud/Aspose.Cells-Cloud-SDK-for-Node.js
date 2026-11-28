// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Style from '../model/style.js';

/**
 * PostUpdateWorksheetCellStyleRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/{cellName}/style
 */
export interface PostUpdateWorksheetCellStyleRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostUpdateWorksheetCellStyleRequest extends RequestOption {
  cellName: string;
  name: string;
  sheetName: string;
  style: Style;
  folder?: string;
  storageName?: string;

  constructor(cellName: string, name: string, sheetName: string, style: Style, opts: PostUpdateWorksheetCellStyleRequestOptions = {}) {
    super();
    this.cellName = cellName;
    this.name = name;
    this.sheetName = sheetName;
    this.style = style;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellName === undefined || this.cellName === null) {
      missing.push('cellName');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.style === undefined || this.style === null) {
      missing.push('style');
    }
    if (missing.length > 0) {
      throw new Error('PostUpdateWorksheetCellStyleRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/{cellName}/style';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{cellName}', encodeURIComponent(String(this.cellName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.style === undefined || this.style === null) {
      return null;
    }
    return toJSONValue(this.style);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
