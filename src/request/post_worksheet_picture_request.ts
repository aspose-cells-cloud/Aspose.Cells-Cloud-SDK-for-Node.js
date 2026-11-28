// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Picture from '../model/picture.js';

/**
 * PostWorksheetPictureRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pictures/{pictureIndex}
 */
export interface PostWorksheetPictureRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetPictureRequest extends RequestOption {
  name: string;
  picture: Picture;
  pictureIndex: number;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, picture: Picture, pictureIndex: number, sheetName: string, opts: PostWorksheetPictureRequestOptions = {}) {
    super();
    this.name = name;
    this.picture = picture;
    this.pictureIndex = pictureIndex;
    this.sheetName = sheetName;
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
    if (this.picture === undefined || this.picture === null) {
      missing.push('picture');
    }
    if (this.pictureIndex === undefined || this.pictureIndex === null) {
      missing.push('pictureIndex');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetPictureRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pictures/{pictureIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{pictureIndex}', encodeURIComponent(String(this.pictureIndex ?? '')));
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
    if (this.picture === undefined || this.picture === null) {
      return null;
    }
    return toJSONValue(this.picture);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
