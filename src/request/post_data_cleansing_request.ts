// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataCleansingRequest from '../model/data_cleansing_request.js';

/**
 * PostDataCleansingRequest - POST /v3.0/cells/datacleansing
 */
export interface PostDataCleansingRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostDataCleansingRequest extends RequestOption {
  dataCleansingRequest: DataCleansingRequest;

  constructor(dataCleansingRequest: DataCleansingRequest, opts: PostDataCleansingRequestOptions = {}) {
    super();
    this.dataCleansingRequest = dataCleansingRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataCleansingRequest === undefined || this.dataCleansingRequest === null) {
      missing.push('dataCleansingRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostDataCleansingRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/datacleansing';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.dataCleansingRequest === undefined || this.dataCleansingRequest === null) {
      return null;
    }
    return toJSONValue(this.dataCleansingRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
