// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type BatchSplitRequest from '../model/batch_split_request.js';

/**
 * PostBatchSplitRequest - POST /v3.0/cells/batch/split
 */
export interface PostBatchSplitRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostBatchSplitRequest extends RequestOption {
  batchSplitRequest: BatchSplitRequest;

  constructor(batchSplitRequest: BatchSplitRequest, opts: PostBatchSplitRequestOptions = {}) {
    super();
    this.batchSplitRequest = batchSplitRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.batchSplitRequest === undefined || this.batchSplitRequest === null) {
      missing.push('batchSplitRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostBatchSplitRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/batch/split';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.batchSplitRequest === undefined || this.batchSplitRequest === null) {
      return null;
    }
    return toJSONValue(this.batchSplitRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
