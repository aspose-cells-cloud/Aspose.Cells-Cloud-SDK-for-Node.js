// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Style from '../model/style.js';

/**
 * PostColumnStyleRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/{columnIndex}/style
 */
export interface PostColumnStyleRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostColumnStyleRequest extends RequestOption {
  columnIndex: number;
  name: string;
  sheetName: string;
  style: Style;
  folder?: string;
  storageName?: string;

  constructor(columnIndex: number, name: string, sheetName: string, style: Style, opts: PostColumnStyleRequestOptions = {}) {
    super();
    this.columnIndex = columnIndex;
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
    if (this.columnIndex === undefined || this.columnIndex === null) {
      missing.push('columnIndex');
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
      throw new Error('PostColumnStyleRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/cells/columns/{columnIndex}/style';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{columnIndex}', encodeURIComponent(String(this.columnIndex ?? '')));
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
