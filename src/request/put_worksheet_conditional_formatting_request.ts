// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type FormatCondition from '../model/format_condition.js';

/**
 * PutWorksheetConditionalFormattingRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/conditionalFormattings
 */
export interface PutWorksheetConditionalFormattingRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetConditionalFormattingRequest extends RequestOption {
  cellArea: string;
  formatcondition: FormatCondition;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(cellArea: string, formatcondition: FormatCondition, name: string, sheetName: string, opts: PutWorksheetConditionalFormattingRequestOptions = {}) {
    super();
    this.cellArea = cellArea;
    this.formatcondition = formatcondition;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellArea === undefined || this.cellArea === null) {
      missing.push('cellArea');
    }
    if (this.formatcondition === undefined || this.formatcondition === null) {
      missing.push('formatcondition');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetConditionalFormattingRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/conditionalFormattings';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['cellArea'] = String(this.cellArea ?? '');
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
    if (this.formatcondition === undefined || this.formatcondition === null) {
      return null;
    }
    return toJSONValue(this.formatcondition);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
