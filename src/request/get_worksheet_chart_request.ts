// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * GetWorksheetChartRequest - GET /v3.0/cells/{name}/worksheets/{sheetName}/charts/{chartNumber}
 */
export interface GetWorksheetChartRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** Chart conversion format.(PNG/TIFF/JPEG/GIF/EMF/BMP) */
  format?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class GetWorksheetChartRequest extends RequestOption {
  chartNumber: number;
  name: string;
  sheetName: string;
  folder?: string;
  format?: string;
  storageName?: string;

  constructor(chartNumber: number, name: string, sheetName: string, opts: GetWorksheetChartRequestOptions = {}) {
    super();
    this.chartNumber = chartNumber;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.format = opts.format;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.chartNumber === undefined || this.chartNumber === null) {
      missing.push('chartNumber');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('GetWorksheetChartRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'GET';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/charts/{chartNumber}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{chartNumber}', encodeURIComponent(String(this.chartNumber ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.format !== undefined && this.format !== null && this.format !== '') {
      query['format'] = String(this.format);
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
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
