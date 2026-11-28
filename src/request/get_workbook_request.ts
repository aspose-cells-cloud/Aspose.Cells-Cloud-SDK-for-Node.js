// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorkbookRequest - GET /v3.0/cells/{name}
 */
export interface GetWorkbookRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The folder where the file is situated. */
  folder?: string;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** The conversion format(CSV/XLS/HTML/MHTML/ODS/PDF/XML/TXT/TIFF/XLSB/XLSM/XLSX/XLTM/XLTX/XPS/PNG/JPG/JPEG/GIF/EMF/BMP/MD[Markdown]/Numbers). */
  format?: string;
  /** Specifies whether set workbook rows to be autofit. */
  isAutoFit?: boolean;
  /** When converting to PDF format, one page per sheet. */
  onePagePerSheet?: boolean;
  onlyAutofitTable?: boolean;
  /** Specifies whether only save table data.Only use pdf to excel. */
  onlySaveTable?: boolean;
  /** Path to save the result. If it's a single file, the `outPath` should encompass both the filename and extension. In the case of multiple files, the `outPath` should only include the folder. */
  outPath?: string;
  /** The storage name where the output file is situated. */
  outStorageName?: string;
  /** The page tall fit on worksheet. */
  pageTallFitOnPerSheet?: boolean;
  /** The page wide fit on worksheet. */
  pageWideFitOnPerSheet?: boolean;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorkbookRequest extends RequestOption {
  name: string;
  checkExcelRestriction?: boolean;
  folder?: string;
  fontsLocation?: string;
  format?: string;
  isAutoFit?: boolean;
  onePagePerSheet?: boolean;
  onlyAutofitTable?: boolean;
  onlySaveTable?: boolean;
  outPath?: string;
  outStorageName?: string;
  pageTallFitOnPerSheet?: boolean;
  pageWideFitOnPerSheet?: boolean;
  password?: string;
  region?: string;
  storageName?: string;

  constructor(name: string, opts: GetWorkbookRequestOptions = {}) {
    super();
    this.name = name;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.folder = opts.folder;
    this.fontsLocation = opts.fontsLocation;
    this.format = opts.format;
    this.isAutoFit = opts.isAutoFit;
    this.onePagePerSheet = opts.onePagePerSheet;
    this.onlyAutofitTable = opts.onlyAutofitTable;
    this.onlySaveTable = opts.onlySaveTable;
    this.outPath = opts.outPath;
    this.outStorageName = opts.outStorageName;
    this.pageTallFitOnPerSheet = opts.pageTallFitOnPerSheet;
    this.pageWideFitOnPerSheet = opts.pageWideFitOnPerSheet;
    this.password = opts.password;
    this.region = opts.region;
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
    if (missing.length > 0) {
      throw new Error('GetWorkbookRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.format !== undefined && this.format !== null && this.format !== '') {
      query['format'] = String(this.format);
    }
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.isAutoFit !== undefined && this.isAutoFit !== null) {
      query['isAutoFit'] = String(this.isAutoFit);
    }
    if (this.onlySaveTable !== undefined && this.onlySaveTable !== null) {
      query['onlySaveTable'] = String(this.onlySaveTable);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.outPath !== undefined && this.outPath !== null && this.outPath !== '') {
      query['outPath'] = String(this.outPath);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.outStorageName !== undefined && this.outStorageName !== null && this.outStorageName !== '') {
      query['outStorageName'] = String(this.outStorageName);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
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
    if (this.onePagePerSheet !== undefined && this.onePagePerSheet !== null) {
      query['onePagePerSheet'] = String(this.onePagePerSheet);
    }
    if (this.onlyAutofitTable !== undefined && this.onlyAutofitTable !== null) {
      query['onlyAutofitTable'] = String(this.onlyAutofitTable);
    }
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['FontsLocation'] = String(this.fontsLocation);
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
