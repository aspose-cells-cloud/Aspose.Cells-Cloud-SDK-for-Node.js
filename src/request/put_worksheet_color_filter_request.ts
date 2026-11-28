// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ColorFilterRequest from '../model/color_filter_request.js';

/**
 * PutWorksheetColorFilterRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/colorFilter
 */
export interface PutWorksheetColorFilterRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Match all blank cell in the list. */
  matchBlanks?: boolean;
  /** Refresh auto filters to hide or unhide the rows. */
  refresh?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetColorFilterRequest extends RequestOption {
  colorFilter: ColorFilterRequest;
  fieldIndex: number;
  name: string;
  range: string;
  sheetName: string;
  folder?: string;
  matchBlanks?: boolean;
  refresh?: boolean;
  storageName?: string;

  constructor(colorFilter: ColorFilterRequest, fieldIndex: number, name: string, range: string, sheetName: string, opts: PutWorksheetColorFilterRequestOptions = {}) {
    super();
    this.colorFilter = colorFilter;
    this.fieldIndex = fieldIndex;
    this.name = name;
    this.range = range;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.matchBlanks = opts.matchBlanks;
    this.refresh = opts.refresh;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.colorFilter === undefined || this.colorFilter === null) {
      missing.push('colorFilter');
    }
    if (this.fieldIndex === undefined || this.fieldIndex === null) {
      missing.push('fieldIndex');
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
      throw new Error('PutWorksheetColorFilterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/colorFilter';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['range'] = String(this.range ?? '');
    query['fieldIndex'] = String(this.fieldIndex ?? '');
    if (this.matchBlanks !== undefined && this.matchBlanks !== null) {
      query['matchBlanks'] = String(this.matchBlanks);
    }
    if (this.refresh !== undefined && this.refresh !== null) {
      query['refresh'] = String(this.refresh);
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
    if (this.colorFilter === undefined || this.colorFilter === null) {
      return null;
    }
    return toJSONValue(this.colorFilter);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
