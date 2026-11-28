// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteWorksheetDateFilterRequest - DELETE /v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/dateFilter
 */
export interface DeleteWorksheetDateFilterRequestOptions {
  /** The day. */
  day?: number;
  /** The folder where the file is situated. */
  folder?: string;
  /** The hour. */
  hour?: number;
  /** The minute. */
  minute?: number;
  /** The month. */
  month?: number;
  /** The second. */
  second?: number;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The year. */
  year?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteWorksheetDateFilterRequest extends RequestOption {
  dateTimeGroupingType: string;
  fieldIndex: number;
  name: string;
  sheetName: string;
  day?: number;
  folder?: string;
  hour?: number;
  minute?: number;
  month?: number;
  second?: number;
  storageName?: string;
  year?: number;

  constructor(dateTimeGroupingType: string, fieldIndex: number, name: string, sheetName: string, opts: DeleteWorksheetDateFilterRequestOptions = {}) {
    super();
    this.dateTimeGroupingType = dateTimeGroupingType;
    this.fieldIndex = fieldIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.day = opts.day;
    this.folder = opts.folder;
    this.hour = opts.hour;
    this.minute = opts.minute;
    this.month = opts.month;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('DeleteWorksheetDateFilterRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/autoFilter/dateFilter';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
