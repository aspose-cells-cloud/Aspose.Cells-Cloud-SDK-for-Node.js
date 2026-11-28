// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetWithFormatRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}
 */
export interface GetWorksheetWithFormatRequestOptions {
  /** Represents the range to be printed. */
  area?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** Export format(CSV/XLS/HTML/MHTML/ODS/PDF/XML/TXT/TIFF/XLSB/XLSM/XLSX/XLTM/XLTX/XPS/PNG/JPG/JPEG/GIF/EMF/BMP/MD[Markdown]/Numbers). */
  format?: string;
  /** Image horizontal resolution. */
  horizontalResolution?: number;
  onePagePerSheet?: boolean;
  /** Represents the page to be printed */
  pageIndex?: number;
  printHeadings?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Image vertical resolution. */
  verticalResolution?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetWithFormatRequest extends RequestOption {
  name: string;
  sheetName: string;
  area?: string;
  folder?: string;
  format?: string;
  horizontalResolution?: number;
  onePagePerSheet?: boolean;
  pageIndex?: number;
  printHeadings?: boolean;
  storageName?: string;
  verticalResolution?: number;

  constructor(name: string, sheetName: string, opts: GetWorksheetWithFormatRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.area = opts.area;
    this.folder = opts.folder;
    this.format = opts.format;
    this.horizontalResolution = opts.horizontalResolution;
    this.onePagePerSheet = opts.onePagePerSheet;
    this.pageIndex = opts.pageIndex;
    this.printHeadings = opts.printHeadings;
    this.storageName = opts.storageName;
    this.verticalResolution = opts.verticalResolution;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('GetWorksheetWithFormatRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.format !== undefined && this.format !== null && this.format !== '') {
      query['format'] = String(this.format);
    }
    if (this.verticalResolution !== undefined && this.verticalResolution !== null) {
      query['verticalResolution'] = String(this.verticalResolution);
    }
    if (this.horizontalResolution !== undefined && this.horizontalResolution !== null) {
      query['horizontalResolution'] = String(this.horizontalResolution);
    }
    if (this.area !== undefined && this.area !== null && this.area !== '') {
      query['area'] = String(this.area);
    }
    if (this.pageIndex !== undefined && this.pageIndex !== null) {
      query['pageIndex'] = String(this.pageIndex);
    }
    if (this.onePagePerSheet !== undefined && this.onePagePerSheet !== null) {
      query['onePagePerSheet'] = String(this.onePagePerSheet);
    }
    if (this.printHeadings !== undefined && this.printHeadings !== null) {
      query['printHeadings'] = String(this.printHeadings);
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
