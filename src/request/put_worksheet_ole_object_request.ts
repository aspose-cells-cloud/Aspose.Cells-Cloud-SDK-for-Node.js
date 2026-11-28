// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetOleObjectRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/oleobjects
 */
export interface PutWorksheetOleObjectRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Height of oleObject, in unit of pixel */
  height?: number;
  /** Image filename path(full file name). */
  imageFile?: string;
  /** OLE filename path(full file name). */
  oleFile?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Upper left column index */
  upperLeftColumn?: number;
  /** Upper left row index */
  upperLeftRow?: number;
  /** Width of oleObject, in unit of pixel */
  width?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetOleObjectRequest extends RequestOption {
  name: string;
  sheetName: string;
  folder?: string;
  height?: number;
  imageFile?: string;
  oleFile?: string;
  storageName?: string;
  upperLeftColumn?: number;
  upperLeftRow?: number;
  width?: number;

  constructor(name: string, sheetName: string, opts: PutWorksheetOleObjectRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.height = opts.height;
    this.imageFile = opts.imageFile;
    this.oleFile = opts.oleFile;
    this.storageName = opts.storageName;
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
      throw new Error('PutWorksheetOleObjectRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/oleobjects';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.upperLeftRow !== undefined && this.upperLeftRow !== null) {
      query['upperLeftRow'] = String(this.upperLeftRow);
    }
    if (this.upperLeftColumn !== undefined && this.upperLeftColumn !== null) {
      query['upperLeftColumn'] = String(this.upperLeftColumn);
    }
    if (this.height !== undefined && this.height !== null) {
      query['height'] = String(this.height);
    }
    if (this.width !== undefined && this.width !== null) {
      query['width'] = String(this.width);
    }
    if (this.oleFile !== undefined && this.oleFile !== null && this.oleFile !== '') {
      query['oleFile'] = String(this.oleFile);
    }
    if (this.imageFile !== undefined && this.imageFile !== null && this.imageFile !== '') {
      query['imageFile'] = String(this.imageFile);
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
