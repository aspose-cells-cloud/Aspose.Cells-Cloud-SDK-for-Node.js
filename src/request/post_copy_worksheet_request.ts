// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CopyOptions from '../model/copy_options.js';

/**
 * PostCopyWorksheetRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/copy
 */
export interface PostCopyWorksheetRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Original workbook folder. */
  sourceFolder?: string;
  /** source Workbook. */
  sourceWorkbook?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostCopyWorksheetRequest extends RequestOption {
  name: string;
  options: CopyOptions;
  sheetName: string;
  sourceSheet: string;
  folder?: string;
  sourceFolder?: string;
  sourceWorkbook?: string;
  storageName?: string;

  constructor(name: string, options: CopyOptions, sheetName: string, sourceSheet: string, opts: PostCopyWorksheetRequestOptions = {}) {
    super();
    this.name = name;
    this.options = options;
    this.sheetName = sheetName;
    this.sourceSheet = sourceSheet;
    this.folder = opts.folder;
    this.sourceFolder = opts.sourceFolder;
    this.sourceWorkbook = opts.sourceWorkbook;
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
    if (this.options === undefined || this.options === null) {
      missing.push('options');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.sourceSheet === undefined || this.sourceSheet === null) {
      missing.push('sourceSheet');
    }
    if (missing.length > 0) {
      throw new Error('PostCopyWorksheetRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/copy';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['sourceSheet'] = String(this.sourceSheet ?? '');
    if (this.sourceWorkbook !== undefined && this.sourceWorkbook !== null && this.sourceWorkbook !== '') {
      query['sourceWorkbook'] = String(this.sourceWorkbook);
    }
    if (this.sourceFolder !== undefined && this.sourceFolder !== null && this.sourceFolder !== '') {
      query['sourceFolder'] = String(this.sourceFolder);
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
    if (this.options === undefined || this.options === null) {
      return null;
    }
    return toJSONValue(this.options);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
