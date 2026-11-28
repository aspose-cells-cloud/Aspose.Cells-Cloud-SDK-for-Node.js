// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetDateFilterRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/dateFilter
 */
export interface PutWorksheetDateFilterRequestOptions {
  /** The day. */
  day?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The hour. */
  hour?: number;
  /** Match all blank cell in the list. */
  matchBlanks?: boolean;
  /** The minute. */
  minute?: number;
  /** The month. */
  month?: number;
  /** Refresh auto filters to hide or unhide the rows. */
  refresh?: boolean;
  /** The second. */
  second?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The year. */
  year?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetDateFilterRequest extends RequestOption {
  dateTimeGroupingType: string;
  fieldIndex: number;
  name: string;
  range: string;
  sheetName: string;
  day?: number;
  folder?: string;
  hour?: number;
  matchBlanks?: boolean;
  minute?: number;
  month?: number;
  refresh?: boolean;
  second?: number;
  storageName?: string;
  year?: number;

  constructor(dateTimeGroupingType: string, fieldIndex: number, name: string, range: string, sheetName: string, opts: PutWorksheetDateFilterRequestOptions = {}) {
    super();
    this.dateTimeGroupingType = dateTimeGroupingType;
    this.fieldIndex = fieldIndex;
    this.name = name;
    this.range = range;
    this.sheetName = sheetName;
    this.day = opts.day;
    this.folder = opts.folder;
    this.hour = opts.hour;
    this.matchBlanks = opts.matchBlanks;
    this.minute = opts.minute;
    this.month = opts.month;
    this.refresh = opts.refresh;
    this.second = opts.second;
    this.storageName = opts.storageName;
    this.year = opts.year;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dateTimeGroupingType === undefined || this.dateTimeGroupingType === null) {
      missing.push('dateTimeGroupingType');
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
      throw new Error('PutWorksheetDateFilterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/dateFilter';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['range'] = String(this.range ?? '');
    query['fieldIndex'] = String(this.fieldIndex ?? '');
    query['dateTimeGroupingType'] = String(this.dateTimeGroupingType ?? '');
    if (this.year !== undefined && this.year !== null) {
      query['year'] = String(this.year);
    }
    if (this.month !== undefined && this.month !== null) {
      query['month'] = String(this.month);
    }
    if (this.day !== undefined && this.day !== null) {
      query['day'] = String(this.day);
    }
    if (this.hour !== undefined && this.hour !== null) {
      query['hour'] = String(this.hour);
    }
    if (this.minute !== undefined && this.minute !== null) {
      query['minute'] = String(this.minute);
    }
    if (this.second !== undefined && this.second !== null) {
      query['second'] = String(this.second);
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
