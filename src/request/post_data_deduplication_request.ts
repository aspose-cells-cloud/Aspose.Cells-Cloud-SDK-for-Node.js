// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataDeduplicationRequest from '../model/data_deduplication_request.js';

/**
 * PostDataDeduplicationRequest - POST /v3.0/cells/datadeduplication
 */
export interface PostDataDeduplicationRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostDataDeduplicationRequest extends RequestOption {
  dataDeduplicationRequest: DataDeduplicationRequest;

  constructor(dataDeduplicationRequest: DataDeduplicationRequest, opts: PostDataDeduplicationRequestOptions = {}) {
    super();
    this.dataDeduplicationRequest = dataDeduplicationRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataDeduplicationRequest === undefined || this.dataDeduplicationRequest === null) {
      missing.push('dataDeduplicationRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostDataDeduplicationRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/datadeduplication';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.dataDeduplicationRequest === undefined || this.dataDeduplicationRequest === null) {
      return null;
    }
    return toJSONValue(this.dataDeduplicationRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
