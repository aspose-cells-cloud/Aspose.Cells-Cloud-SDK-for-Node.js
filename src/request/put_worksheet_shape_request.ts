// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Shape from '../model/shape.js';

/**
 * PutWorksheetShapeRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/shapes
 */
export interface PutWorksheetShapeRequestOptions {
  /** Shape object type */
  drawingType?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** Represents the width of Spinner, in unit of pixel. */
  height?: number;
  /** Represents the horizontal offset of Spinner from its left column, in unit of pixel. */
  left?: number;
  shapeDTO?: Shape;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Represents the vertical offset of Spinner from its left row, in unit of pixel. */
  top?: number;
  /** Upper left column index. */
  upperLeftColumn?: number;
  /** Upper left row index. */
  upperLeftRow?: number;
  /** Represents the height of Spinner, in unit of pixel. */
  width?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetShapeRequest extends RequestOption {
  name: string;
  sheetName: string;
  drawingType?: string;
  folder?: string;
  height?: number;
  left?: number;
  shapeDTO?: Shape;
  storageName?: string;
  top?: number;
  upperLeftColumn?: number;
  upperLeftRow?: number;
  width?: number;

  constructor(name: string, sheetName: string, opts: PutWorksheetShapeRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.drawingType = opts.drawingType;
    this.folder = opts.folder;
    this.height = opts.height;
    this.left = opts.left;
    this.shapeDTO = opts.shapeDTO;
    this.storageName = opts.storageName;
    this.top = opts.top;
    this.upperLeftColumn = opts.upperLeftColumn;
    this.upperLeftRow = opts.upperLeftRow;
    this.width = opts.width;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetShapeRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/shapes';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.drawingType !== undefined && this.drawingType !== null && this.drawingType !== '') {
      query['DrawingType'] = String(this.drawingType);
    }
    if (this.upperLeftRow !== undefined && this.upperLeftRow !== null) {
      query['upperLeftRow'] = String(this.upperLeftRow);
    }
    if (this.upperLeftColumn !== undefined && this.upperLeftColumn !== null) {
      query['upperLeftColumn'] = String(this.upperLeftColumn);
    }
    if (this.top !== undefined && this.top !== null) {
      query['top'] = String(this.top);
    }
    if (this.left !== undefined && this.left !== null) {
      query['left'] = String(this.left);
    }
    if (this.width !== undefined && this.width !== null) {
      query['width'] = String(this.width);
    }
    if (this.height !== undefined && this.height !== null) {
      query['height'] = String(this.height);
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
    if (this.shapeDTO === undefined || this.shapeDTO === null) {
      return null;
    }
    return toJSONValue(this.shapeDTO);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
