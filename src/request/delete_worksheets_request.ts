// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type MatchConditionRequest from '../model/match_condition_request.js';

/**
 * DeleteWorksheetsRequest - DELETE /v3.0/cells/{name}/worksheets
 */
export interface DeleteWorksheetsRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  matchCondition?: MatchConditionRequest;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteWorksheetsRequest extends RequestOption {
  name: string;
  folder?: string;
  matchCondition?: MatchConditionRequest;
  storageName?: string;

  constructor(name: string, opts: DeleteWorksheetsRequestOptions = {}) {
    super();
    this.name = name;
    this.folder = opts.folder;
    this.matchCondition = opts.matchCondition;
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
    if (missing.length > 0) {
      throw new Error('DeleteWorksheetsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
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
    if (this.matchCondition === undefined || this.matchCondition === null) {
      return null;
    }
    return toJSONValue(this.matchCondition);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
