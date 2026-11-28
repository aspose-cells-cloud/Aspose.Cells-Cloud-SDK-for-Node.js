// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * AddPictureInCellRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/pictures/addPictureInCell
 */
export interface AddPictureInCellRequestOptions {
  folder?: string;
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class AddPictureInCellRequest extends RequestOption {
  cellName: string;
  name: string;
  picturePath: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(cellName: string, name: string, picturePath: string, sheetName: string, opts: AddPictureInCellRequestOptions = {}) {
    super();
    this.cellName = cellName;
    this.name = name;
    this.picturePath = picturePath;
    this.sheetName = sheetName;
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
    if (this.picturePath === undefined || this.picturePath === null) {
      missing.push('picturePath');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('AddPictureInCellRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pictures/addPictureInCell';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['cellName'] = String(this.cellName ?? '');
    query['picturePath'] = String(this.picturePath ?? '');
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
