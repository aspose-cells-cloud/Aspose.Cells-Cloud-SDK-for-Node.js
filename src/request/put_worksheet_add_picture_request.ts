// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Picture from '../model/picture.js';

/**
 * PutWorksheetAddPictureRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/pictures
 */
export interface PutWorksheetAddPictureRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The image low right column. */
  lowerRightColumn?: number;
  /** The image low right row. */
  lowerRightRow?: number;
  /** Pictute object */
  picture?: Picture;
  /** The picture path, if not provided the picture data is inspected in the request body. */
  picturePath?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The image upper left column. */
  upperLeftColumn?: number;
  /** The image upper left row. */
  upperLeftRow?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetAddPictureRequest extends RequestOption {
  name: string;
  sheetName: string;
  folder?: string;
  lowerRightColumn?: number;
  lowerRightRow?: number;
  picture?: Picture;
  picturePath?: string;
  storageName?: string;
  upperLeftColumn?: number;
  upperLeftRow?: number;

  constructor(name: string, sheetName: string, opts: PutWorksheetAddPictureRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.lowerRightColumn = opts.lowerRightColumn;
    this.lowerRightRow = opts.lowerRightRow;
    this.picture = opts.picture;
    this.picturePath = opts.picturePath;
    this.storageName = opts.storageName;
    this.upperLeftColumn = opts.upperLeftColumn;
    this.upperLeftRow = opts.upperLeftRow;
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
      throw new Error('PutWorksheetAddPictureRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pictures';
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
    if (this.lowerRightRow !== undefined && this.lowerRightRow !== null) {
      query['lowerRightRow'] = String(this.lowerRightRow);
    }
    if (this.lowerRightColumn !== undefined && this.lowerRightColumn !== null) {
      query['lowerRightColumn'] = String(this.lowerRightColumn);
    }
    if (this.picturePath !== undefined && this.picturePath !== null && this.picturePath !== '') {
      query['picturePath'] = String(this.picturePath);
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
    if (this.picture === undefined || this.picture === null) {
      return null;
    }
    return toJSONValue(this.picture);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
