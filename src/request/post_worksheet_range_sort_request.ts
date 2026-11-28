// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataSorter from '../model/data_sorter.js';

/**
 * PostWorksheetRangeSortRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/sort
 */
export interface PostWorksheetRangeSortRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetRangeSortRequest extends RequestOption {
  cellArea: string;
  dataSorter: DataSorter;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(cellArea: string, dataSorter: DataSorter, name: string, sheetName: string, opts: PostWorksheetRangeSortRequestOptions = {}) {
    super();
    this.cellArea = cellArea;
    this.dataSorter = dataSorter;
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
    if (this.cellArea === undefined || this.cellArea === null) {
      missing.push('cellArea');
    }
    if (this.dataSorter === undefined || this.dataSorter === null) {
      missing.push('dataSorter');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetRangeSortRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/sort';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['cellArea'] = String(this.cellArea ?? '');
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
