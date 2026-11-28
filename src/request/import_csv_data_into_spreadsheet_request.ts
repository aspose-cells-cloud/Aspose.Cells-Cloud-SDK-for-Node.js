// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * ImportCSVDataIntoSpreadsheetRequest - PUT /v4.0/cells/import/data/csv
 */
export interface ImportCSVDataIntoSpreadsheetRequestOptions {
  /** Whether the string in text file is converted to numeric data. */
  convertNumericData?: boolean;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Controls the insertion behavior. true: inserts data; false: overwrites existing data. */
  insert?: boolean;
  /** (Optional) The folder path where the workbook is stored. The default is null. */
  outPath?: string;
  /** Output file Storage Name. */
  outStorageName?: string;
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  splitter?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class ImportCSVDataIntoSpreadsheetRequest extends RequestOption {
  datafile: any;
  spreadsheet: any;
  startcell: string;
  worksheet: string;
  convertNumericData?: boolean;
  fontsLocation?: string;
  insert?: boolean;
  outPath?: string;
  outStorageName?: string;
  password?: string;
  region?: string;
  splitter?: string;

  constructor(datafile: any, spreadsheet: any, startcell: string, worksheet: string, opts: ImportCSVDataIntoSpreadsheetRequestOptions = {}) {
    super();
    this.datafile = datafile;
    this.spreadsheet = spreadsheet;
    this.startcell = startcell;
    this.worksheet = worksheet;
    this.convertNumericData = opts.convertNumericData;
    this.fontsLocation = opts.fontsLocation;
    this.insert = opts.insert;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.password = opts.password;
    this.region = opts.region;
    this.splitter = opts.splitter;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.datafile === undefined || this.datafile === null || this.datafile === '') {
      missing.push('datafile');
    }
    if (this.spreadsheet === undefined || this.spreadsheet === null || this.spreadsheet === '') {
      missing.push('Spreadsheet');
    }
    if (this.startcell === undefined || this.startcell === null) {
      missing.push('startcell');
    }
    if (this.worksheet === undefined || this.worksheet === null) {
      missing.push('worksheet');
    }
    if (missing.length > 0) {
      throw new Error('ImportCSVDataIntoSpreadsheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/import/data/csv';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['worksheet'] = String(this.worksheet ?? '');
    query['startcell'] = String(this.startcell ?? '');
    if (this.insert !== undefined && this.insert !== null) {
      query['insert'] = String(this.insert);
    }
    if (this.convertNumericData !== undefined && this.convertNumericData !== null) {
      query['convertNumericData'] = String(this.convertNumericData);
    }
    if (this.splitter !== undefined && this.splitter !== null && this.splitter !== '') {
      query['splitter'] = String(this.splitter);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['fontsLocation'] = String(this.fontsLocation);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'multipart/form-data' };
  }

  getJsonBody(): unknown {
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    const form: Record<string, unknown> = {};
    if (this.datafile !== undefined && this.datafile !== null) {
      form['datafile'] = this.datafile;
    }
    if (this.spreadsheet !== undefined && this.spreadsheet !== null) {
      form['Spreadsheet'] = this.spreadsheet;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
