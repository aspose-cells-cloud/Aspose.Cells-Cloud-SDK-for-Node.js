// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Axis from '../model/axis.js';

/**
 * PostChartSecondCategoryAxisRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/charts/{chartIndex}/secondcategoryaxis
 */
export interface PostChartSecondCategoryAxisRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostChartSecondCategoryAxisRequest extends RequestOption {
  axis: Axis;
  chartIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(axis: Axis, chartIndex: number, name: string, sheetName: string, opts: PostChartSecondCategoryAxisRequestOptions = {}) {
    super();
    this.axis = axis;
    this.chartIndex = chartIndex;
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
    if (this.axis === undefined || this.axis === null) {
      missing.push('axis');
    }
    if (this.chartIndex === undefined || this.chartIndex === null) {
      missing.push('chartIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostChartSecondCategoryAxisRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/charts/{chartIndex}/secondcategoryaxis';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{chartIndex}', encodeURIComponent(String(this.chartIndex ?? '')));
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
    if (this.axis === undefined || this.axis === null) {
      return null;
    }
    return toJSONValue(this.axis);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
