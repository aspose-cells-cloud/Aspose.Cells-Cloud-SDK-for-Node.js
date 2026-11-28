// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type SparklineGroup from '../model/sparkline_group.js';

/**
 * PostWorksheetSparklineGroupRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/sparklineGroups/{sparklineGroupIndex}
 */
export interface PostWorksheetSparklineGroupRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetSparklineGroupRequest extends RequestOption {
  name: string;
  sheetName: string;
  sparklineGroup: SparklineGroup;
  sparklineGroupIndex: number;
  folder?: string;
  storageName?: string;

  constructor(name: string, sheetName: string, sparklineGroup: SparklineGroup, sparklineGroupIndex: number, opts: PostWorksheetSparklineGroupRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.sparklineGroup = sparklineGroup;
    this.sparklineGroupIndex = sparklineGroupIndex;
    this.folder = opts.folder;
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
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.sparklineGroup === undefined || this.sparklineGroup === null) {
      missing.push('sparklineGroup');
    }
    if (this.sparklineGroupIndex === undefined || this.sparklineGroupIndex === null) {
      missing.push('sparklineGroupIndex');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetSparklineGroupRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/sparklineGroups/{sparklineGroupIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{sparklineGroupIndex}', encodeURIComponent(String(this.sparklineGroupIndex ?? '')));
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
    if (this.sparklineGroup === undefined || this.sparklineGroup === null) {
      return null;
    }
    return toJSONValue(this.sparklineGroup);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
