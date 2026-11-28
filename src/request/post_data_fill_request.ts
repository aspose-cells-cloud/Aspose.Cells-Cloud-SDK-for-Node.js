// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataFillRequest from '../model/data_fill_request.js';

/**
 * PostDataFillRequest - POST /v3.0/cells/datafill
 */
export interface PostDataFillRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostDataFillRequest extends RequestOption {
  dataFillRequest: DataFillRequest;

  constructor(dataFillRequest: DataFillRequest, opts: PostDataFillRequestOptions = {}) {
    super();
    this.dataFillRequest = dataFillRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataFillRequest === undefined || this.dataFillRequest === null) {
      missing.push('dataFillRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostDataFillRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/datafill';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.dataFillRequest === undefined || this.dataFillRequest === null) {
      return null;
    }
    return toJSONValue(this.dataFillRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
