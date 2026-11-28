// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetFilterTop10Request - PUT /v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/filterTop10
 */
export interface PutWorksheetFilterTop10RequestOptions {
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

export default class PutWorksheetFilterTop10Request extends RequestOption {
  fieldIndex: number;
  isPercent: boolean;
  isTop: boolean;
  itemCount: number;
  name: string;
  range: string;
  sheetName: string;
  folder?: string;
  matchBlanks?: boolean;
  refresh?: boolean;
  storageName?: string;

  constructor(fieldIndex: number, isPercent: boolean, isTop: boolean, itemCount: number, name: string, range: string, sheetName: string, opts: PutWorksheetFilterTop10RequestOptions = {}) {
    super();
    this.fieldIndex = fieldIndex;
    this.isPercent = isPercent;
    this.isTop = isTop;
    this.itemCount = itemCount;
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
    if (this.fieldIndex === undefined || this.fieldIndex === null) {
      missing.push('fieldIndex');
    }
    if (this.isPercent === undefined || this.isPercent === null) {
      missing.push('isPercent');
    }
    if (this.isTop === undefined || this.isTop === null) {
      missing.push('isTop');
    }
    if (this.itemCount === undefined || this.itemCount === null) {
      missing.push('itemCount');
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
      throw new Error('PutWorksheetFilterTop10Request: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/filterTop10';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['range'] = String(this.range ?? '');
    query['fieldIndex'] = String(this.fieldIndex ?? '');
    query['isTop'] = String(this.isTop ?? '');
    query['isPercent'] = String(this.isPercent ?? '');
    query['itemCount'] = String(this.itemCount ?? '');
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
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
