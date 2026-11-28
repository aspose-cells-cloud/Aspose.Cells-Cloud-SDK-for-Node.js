// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataSorter from '../model/data_sorter.js';

/**
 * PostWorksheetListObjectSortTableRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listObjectIndex}/sort
 */
export interface PostWorksheetListObjectSortTableRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetListObjectSortTableRequest extends RequestOption {
  dataSorter: DataSorter;
  listObjectIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(dataSorter: DataSorter, listObjectIndex: number, name: string, sheetName: string, opts: PostWorksheetListObjectSortTableRequestOptions = {}) {
    super();
    this.dataSorter = dataSorter;
    this.listObjectIndex = listObjectIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataSorter === undefined || this.dataSorter === null) {
      missing.push('dataSorter');
    }
    if (this.listObjectIndex === undefined || this.listObjectIndex === null) {
      missing.push('listObjectIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetListObjectSortTableRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/listobjects/{listObjectIndex}/sort';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{listObjectIndex}', encodeURIComponent(String(this.listObjectIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.dataSorter === undefined || this.dataSorter === null) {
      return null;
    }
    return toJSONValue(this.dataSorter);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
