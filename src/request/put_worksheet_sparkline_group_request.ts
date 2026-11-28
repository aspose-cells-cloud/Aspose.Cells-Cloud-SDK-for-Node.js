// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetSparklineGroupRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/sparklineGroups
 */
export interface PutWorksheetSparklineGroupRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetSparklineGroupRequest extends RequestOption {
  dataRange: string;
  isVertical: boolean;
  locationRange: string;
  name: string;
  sheetName: string;
  type: string;
  folder?: string;
  storageName?: string;

  constructor(dataRange: string, isVertical: boolean, locationRange: string, name: string, sheetName: string, type: string, opts: PutWorksheetSparklineGroupRequestOptions = {}) {
    super();
    this.dataRange = dataRange;
    this.isVertical = isVertical;
    this.locationRange = locationRange;
    this.name = name;
    this.sheetName = sheetName;
    this.type = type;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataRange === undefined || this.dataRange === null) {
      missing.push('dataRange');
    }
    if (this.isVertical === undefined || this.isVertical === null) {
      missing.push('isVertical');
    }
    if (this.locationRange === undefined || this.locationRange === null) {
      missing.push('locationRange');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.type === undefined || this.type === null) {
      missing.push('type');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetSparklineGroupRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/sparklineGroups';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['type'] = String(this.type ?? '');
    query['dataRange'] = String(this.dataRange ?? '');
    query['isVertical'] = String(this.isVertical ?? '');
    query['locationRange'] = String(this.locationRange ?? '');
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
