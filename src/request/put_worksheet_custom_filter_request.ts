// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetCustomFilterRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/custom
 */
export interface PutWorksheetCustomFilterRequestOptions {
  /** The custom criteria. */
  criteria2?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** true/false */
  isAnd?: boolean;
  /** Match all blank cell in the list. */
  matchBlanks?: boolean;
  operatorType2?: string;
  /** Refresh auto filters to hide or unhide the rows. */
  refresh?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetCustomFilterRequest extends RequestOption {
  criteria1: string;
  fieldIndex: number;
  name: string;
  operatorType1: string;
  range: string;
  sheetName: string;
  criteria2?: string;
  folder?: string;
  isAnd?: boolean;
  matchBlanks?: boolean;
  operatorType2?: string;
  refresh?: boolean;
  storageName?: string;

  constructor(criteria1: string, fieldIndex: number, name: string, operatorType1: string, range: string, sheetName: string, opts: PutWorksheetCustomFilterRequestOptions = {}) {
    super();
    this.criteria1 = criteria1;
    this.fieldIndex = fieldIndex;
    this.name = name;
    this.operatorType1 = operatorType1;
    this.range = range;
    this.sheetName = sheetName;
    this.criteria2 = opts.criteria2;
    this.folder = opts.folder;
    this.isAnd = opts.isAnd;
    this.matchBlanks = opts.matchBlanks;
    this.operatorType2 = opts.operatorType2;
    this.refresh = opts.refresh;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.criteria1 === undefined || this.criteria1 === null) {
      missing.push('criteria1');
    }
    if (this.fieldIndex === undefined || this.fieldIndex === null) {
      missing.push('fieldIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.operatorType1 === undefined || this.operatorType1 === null) {
      missing.push('operatorType1');
    }
    if (this.range === undefined || this.range === null) {
      missing.push('range');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetCustomFilterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/custom';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['range'] = String(this.range ?? '');
    query['fieldIndex'] = String(this.fieldIndex ?? '');
    query['operatorType1'] = String(this.operatorType1 ?? '');
    query['criteria1'] = String(this.criteria1 ?? '');
    if (this.isAnd !== undefined && this.isAnd !== null) {
      query['isAnd'] = String(this.isAnd);
    }
    if (this.operatorType2 !== undefined && this.operatorType2 !== null && this.operatorType2 !== '') {
      query['operatorType2'] = String(this.operatorType2);
    }
    if (this.criteria2 !== undefined && this.criteria2 !== null && this.criteria2 !== '') {
      query['criteria2'] = String(this.criteria2);
    }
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
