// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Shape from '../model/shape.js';

/**
 * PostWorksheetShapeRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/shapes/{shapeindex}
 */
export interface PostWorksheetShapeRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetShapeRequest extends RequestOption {
  dto: Shape;
  name: string;
  shapeindex: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(dto: Shape, name: string, shapeindex: number, sheetName: string, opts: PostWorksheetShapeRequestOptions = {}) {
    super();
    this.dto = dto;
    this.name = name;
    this.shapeindex = shapeindex;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dto === undefined || this.dto === null) {
      missing.push('dto');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.shapeindex === undefined || this.shapeindex === null) {
      missing.push('shapeindex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetShapeRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/shapes/{shapeindex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{shapeindex}', encodeURIComponent(String(this.shapeindex ?? '')));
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
    if (this.dto === undefined || this.dto === null) {
      return null;
    }
    return toJSONValue(this.dto);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
