// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type SaveOptions from '../model/save_options.js';

/**
 * PostWorkbookSaveAsRequest - POST /v3.0/cells/{name}/SaveAs
 */
export interface PostWorkbookSaveAsRequestOptions {
  /** Whether check restriction of excel file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The folder where the file is situated. */
  folder?: string;
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Indicates if Autofit columns in workbook. */
  isAutoFitColumns?: boolean;
  /** Indicates if Autofit rows in workbook. */
  isAutoFitRows?: boolean;
  onePagePerSheet?: boolean;
  /** The storage name where the output file is situated. */
  outStorageName?: string;
  /** The page tall fit on worksheet. */
  pageTallFitOnPerSheet?: boolean;
  /** The page wide fit on worksheet. */
  pageWideFitOnPerSheet?: boolean;
  /** The regional settings for workbook. */
  region?: string;
  saveOptions?: SaveOptions;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookSaveAsRequest extends RequestOption {
  name: string;
  newfilename: string;
  checkExcelRestriction?: boolean;
  folder?: string;
  fontsLocation?: string;
  isAutoFitColumns?: boolean;
  isAutoFitRows?: boolean;
  onePagePerSheet?: boolean;
  outStorageName?: string;
  pageTallFitOnPerSheet?: boolean;
  pageWideFitOnPerSheet?: boolean;
  region?: string;
  saveOptions?: SaveOptions;
  storageName?: string;

  constructor(name: string, newfilename: string, opts: PostWorkbookSaveAsRequestOptions = {}) {
    super();
    this.name = name;
    this.newfilename = newfilename;
    this.checkExcelRestriction = opts.checkExcelRestriction;
    this.folder = opts.folder;
    this.fontsLocation = opts.fontsLocation;
    this.isAutoFitColumns = opts.isAutoFitColumns;
    this.isAutoFitRows = opts.isAutoFitRows;
    this.onePagePerSheet = opts.onePagePerSheet;
    this.outStorageName = opts.outStorageName;
    this.pageTallFitOnPerSheet = opts.pageTallFitOnPerSheet;
    this.pageWideFitOnPerSheet = opts.pageWideFitOnPerSheet;
    this.region = opts.region;
    this.saveOptions = opts.saveOptions;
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
    if (this.newfilename === undefined || this.newfilename === null) {
      missing.push('newfilename');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbookSaveAsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/SaveAs';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['newfilename'] = String(this.newfilename ?? '');
    if (this.isAutoFitRows !== undefined && this.isAutoFitRows !== null) {
      query['isAutoFitRows'] = String(this.isAutoFitRows);
    }
    if (this.isAutoFitColumns !== undefined && this.isAutoFitColumns !== null) {
      query['isAutoFitColumns'] = String(this.isAutoFitColumns);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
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
    if (this.saveOptions === undefined || this.saveOptions === null) {
      return null;
    }
    return toJSONValue(this.saveOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
