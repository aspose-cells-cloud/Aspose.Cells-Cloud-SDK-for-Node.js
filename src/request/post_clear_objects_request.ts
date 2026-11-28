// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PostClearObjectsRequest - POST /v3.0/cells/clearobjects
 */
export interface PostClearObjectsRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The output data file format.(CSV/XLS/HTML/MHTML/ODS/PDF/XML/TXT/TIFF/XLSB/XLSM/XLSX/XLTM/XLTX/XPS/PNG/JPG/JPEG/GIF/EMF/BMP/MD[Markdown]/Numbers) */
  outFormat?: string;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** The worksheet name, specify the scope of the deletion. */
  sheetname?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostClearObjectsRequest extends RequestOption {
  file: any;
  objecttype: string;
  checkExcelRestriction?: boolean;
  outFormat?: string;
  password?: string;
  region?: string;
  sheetname?: string;

  constructor(file: any, objecttype: string, opts: PostClearObjectsRequestOptions = {}) {
    super();
    this.file = file;
    this.objecttype = objecttype;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.outFormat = opts.outFormat;
    this.password = opts.password;
    this.region = opts.region;
    this.sheetname = opts.sheetname;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (this.objecttype === undefined || this.objecttype === null) {
      missing.push('objecttype');
    }
    if (missing.length > 0) {
      throw new Error('PostClearObjectsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/clearobjects';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['objecttype'] = String(this.objecttype ?? '');
    if (this.sheetname !== undefined && this.sheetname !== null && this.sheetname !== '') {
      query['sheetname'] = String(this.sheetname);
    }
    if (this.outFormat !== undefined && this.outFormat !== null && this.outFormat !== '') {
      query['outFormat'] = String(this.outFormat);
    }
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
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
