// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ProtectSheetParameter from '../model/protect_sheet_parameter.js';

/**
 * DeleteUnprotectWorksheetRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/protection
 */
export interface DeleteUnprotectWorksheetRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteUnprotectWorksheetRequest extends RequestOption {
  name: string;
  protectParameter: ProtectSheetParameter;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(name: string, protectParameter: ProtectSheetParameter, sheetName: string, opts: DeleteUnprotectWorksheetRequestOptions = {}) {
    super();
    this.name = name;
    this.protectParameter = protectParameter;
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
    if (this.protectParameter === undefined || this.protectParameter === null) {
      missing.push('protectParameter');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('DeleteUnprotectWorksheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/protection';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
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
    if (this.protectParameter === undefined || this.protectParameter === null) {
      return null;
    }
    return toJSONValue(this.protectParameter);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
