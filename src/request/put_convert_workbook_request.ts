// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutConvertWorkbookRequest - PUT /v3.0/cells/convert
 */
export interface PutConvertWorkbookRequestOptions {
  /** Auto-fits the columns width in this workbook. */
  autoColumnsFit?: boolean;
  /** Auto-fits all rows in this workbook. */
  autoRowsFit?: boolean;
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** When converting to PDF format, one page per sheet. */
  onePagePerSheet?: boolean;
  /** Path to save the result. If it's a single file, the `outPath` should encompass both the filename and extension. In the case of multiple files, the `outPath` should only include the folder. */
  outPath?: string;
  /** Convert the specified page of worksheet, sheetName is required. */
  pageIndex?: number;
  /** The page tall fit on worksheet. */
  pageTallFitOnPerSheet?: boolean;
  /** The page wide fit on worksheet. */
  pageWideFitOnPerSheet?: boolean;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** Convert the specified worksheet. */
  sheetName?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The format of the input file stream. */
  streamFormat?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutConvertWorkbookRequest extends RequestOption {
  file: any;
  format: string;
  autoColumnsFit?: boolean;
  autoRowsFit?: boolean;
  checkExcelRestriction?: boolean;
  fontsLocation?: string;
  onePagePerSheet?: boolean;
  outPath?: string;
  pageIndex?: number;
  pageTallFitOnPerSheet?: boolean;
  pageWideFitOnPerSheet?: boolean;
  password?: string;
  region?: string;
  sheetName?: string;
  storageName?: string;
  streamFormat?: string;

  constructor(file: any, format: string, opts: PutConvertWorkbookRequestOptions = {}) {
    super();
    this.file = file;
    this.format = format;
    this.autoColumnsFit = opts.autoColumnsFit;
    this.autoRowsFit = opts.autoRowsFit;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.fontsLocation = opts.fontsLocation;
    this.onePagePerSheet = opts.onePagePerSheet;
    this.outPath = opts.outPath;
    this.pageIndex = opts.pageIndex;
    this.pageTallFitOnPerSheet = opts.pageTallFitOnPerSheet;
    this.pageWideFitOnPerSheet = opts.pageWideFitOnPerSheet;
    this.password = opts.password;
    this.region = opts.region;
    this.sheetName = opts.sheetName;
    this.storageName = opts.storageName;
    this.streamFormat = opts.streamFormat;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (this.format === undefined || this.format === null) {
      missing.push('format');
    }
    if (missing.length > 0) {
      throw new Error('PutConvertWorkbookRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/convert';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['format'] = String(this.format ?? '');
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    if (this.streamFormat !== undefined && this.streamFormat !== null && this.streamFormat !== '') {
      query['streamFormat'] = String(this.streamFormat);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.pageWideFitOnPerSheet !== undefined && this.pageWideFitOnPerSheet !== null) {
      query['pageWideFitOnPerSheet'] = String(this.pageWideFitOnPerSheet);
    }
    if (this.pageTallFitOnPerSheet !== undefined && this.pageTallFitOnPerSheet !== null) {
      query['pageTallFitOnPerSheet'] = String(this.pageTallFitOnPerSheet);
    }
    if (this.sheetName !== undefined && this.sheetName !== null && this.sheetName !== '') {
      query['sheetName'] = String(this.sheetName);
    }
    if (this.pageIndex !== undefined && this.pageIndex !== null) {
      query['pageIndex'] = String(this.pageIndex);
    }
    if (this.onePagePerSheet !== undefined && this.onePagePerSheet !== null) {
      query['onePagePerSheet'] = String(this.onePagePerSheet);
    }
    if (this.autoRowsFit !== undefined && this.autoRowsFit !== null) {
      query['AutoRowsFit'] = String(this.autoRowsFit);
    }
    if (this.autoColumnsFit !== undefined && this.autoColumnsFit !== null) {
      query['AutoColumnsFit'] = String(this.autoColumnsFit);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['FontsLocation'] = String(this.fontsLocation);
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
    if (this.file !== undefined && this.file !== null) {
      form['File'] = this.file;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
