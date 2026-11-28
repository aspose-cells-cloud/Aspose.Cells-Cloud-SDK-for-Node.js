// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorkbookCreateRequest - PUT /v3.0/cells/{name}
 */
export interface PutWorkbookCreateRequestOptions {
  checkExcelRestriction?: boolean;
  /** Smart marker data file, if the data not provided the request content is checked for the data. */
  dataFile?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** Specifies whether to write over targer file. */
  isWriteOver?: boolean;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The template file, if the data not provided default workbook is created. */
  templateFile?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorkbookCreateRequest extends RequestOption {
  name: string;
  checkExcelRestriction?: boolean;
  dataFile?: string;
  folder?: string;
  isWriteOver?: boolean;
  storageName?: string;
  templateFile?: string;

  constructor(name: string, opts: PutWorkbookCreateRequestOptions = {}) {
    super();
    this.name = name;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.dataFile = opts.dataFile;
    this.folder = opts.folder;
    this.isWriteOver = opts.isWriteOver;
    this.storageName = opts.storageName;
    this.templateFile = opts.templateFile;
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
      throw new Error('PutWorkbookCreateRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.templateFile !== undefined && this.templateFile !== null && this.templateFile !== '') {
      query['templateFile'] = String(this.templateFile);
    }
    if (this.dataFile !== undefined && this.dataFile !== null && this.dataFile !== '') {
      query['dataFile'] = String(this.dataFile);
    }
    if (this.isWriteOver !== undefined && this.isWriteOver !== null) {
      query['isWriteOver'] = String(this.isWriteOver);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    if (this.checkExcelRestriction !== undefined && this.checkExcelRestriction !== null) {
      query['checkExcelRestriction'] = String(this.checkExcelRestriction);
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
