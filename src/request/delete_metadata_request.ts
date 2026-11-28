// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteMetadataRequest - POST /v3.0/cells/metadata/delete
 */
export interface DeleteMetadataRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The output data file format.(CSV/XLS/HTML/MHTML/ODS/PDF/XML/TXT/TIFF/XLSB/XLSM/XLSX/XLTM/XLTX/XPS/PNG/JPG/JPEG/GIF/EMF/BMP/MD[Markdown]/Numbers) */
  outFormat?: string;
  /** The password needed to open an Excel file. */
  password?: string;
  /** Cells document property name. */
  type?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteMetadataRequest extends RequestOption {
  file: any;
  checkExcelRestriction?: boolean;
  outFormat?: string;
  password?: string;
  type?: string;

  constructor(file: any, opts: DeleteMetadataRequestOptions = {}) {
    super();
    this.file = file;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.outFormat = opts.outFormat;
    this.password = opts.password;
    this.type = opts.type;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (missing.length > 0) {
      throw new Error('DeleteMetadataRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/metadata/delete';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.type !== undefined && this.type !== null && this.type !== '') {
      query['type'] = String(this.type);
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
