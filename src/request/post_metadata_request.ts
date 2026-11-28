// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CellsDocumentProperty from '../model/cells_document_property.js';

/**
 * PostMetadataRequest - POST /v3.0/cells/metadata/update
 */
export interface PostMetadataRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The output data file format.(CSV/XLS/HTML/MHTML/ODS/PDF/XML/TXT/TIFF/XLSB/XLSM/XLSX/XLTM/XLTX/XPS/PNG/JPG/JPEG/GIF/EMF/BMP/MD[Markdown]/Numbers) */
  outFormat?: string;
  /** The password needed to open an Excel file. */
  password?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostMetadataRequest extends RequestOption {
  cellsDocuments: Array<CellsDocumentProperty>;
  file: any;
  checkExcelRestriction?: boolean;
  outFormat?: string;
  password?: string;
  region?: string;

  constructor(cellsDocuments: Array<CellsDocumentProperty>, file: any, opts: PostMetadataRequestOptions = {}) {
    super();
    this.cellsDocuments = cellsDocuments;
    this.file = file;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.outFormat = opts.outFormat;
    this.password = opts.password;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellsDocuments === undefined || this.cellsDocuments === null) {
      missing.push('cellsDocuments');
    }
    if (this.file === undefined || this.file === null || this.file === '') {
      missing.push('File');
    }
    if (missing.length > 0) {
      throw new Error('PostMetadataRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/metadata/update';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
    }
    if (this.outFormat !== undefined && this.outFormat !== null && this.outFormat !== '') {
      query['outFormat'] = String(this.outFormat);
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
    if (this.cellsDocuments === undefined || this.cellsDocuments === null) {
      return null;
    }
    return toJSONValue(this.cellsDocuments);
  }

  getMultipartForm(): Record<string, unknown> | null {
    const form: Record<string, unknown> = {};
    if (this.file !== undefined && this.file !== null) {
      form['File'] = this.file;
    }
    return Object.keys(form).length > 0 ? form : null;
  }
}
