// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Title from '../model/title.js';

/**
 * PutWorksheetChartTitleRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/charts/{chartIndex}/title
 */
export interface PutWorksheetChartTitleRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** TitleChart title. */
  title?: Title;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetChartTitleRequest extends RequestOption {
  chartIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;
  title?: Title;

  constructor(chartIndex: number, name: string, sheetName: string, opts: PutWorksheetChartTitleRequestOptions = {}) {
    super();
    this.chartIndex = chartIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    this.title = opts.title;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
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
      throw new Error('PutWorksheetChartTitleRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/charts/{chartIndex}/title';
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
    if (this.title === undefined || this.title === null) {
      return null;
    }
    return toJSONValue(this.title);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
