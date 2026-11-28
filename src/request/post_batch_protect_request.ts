// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type BatchProtectRequest from '../model/batch_protect_request.js';

/**
 * PostBatchProtectRequest - POST /v3.0/cells/batch/protect
 */
export interface PostBatchProtectRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostBatchProtectRequest extends RequestOption {
  batchProtectRequest: BatchProtectRequest;

  constructor(batchProtectRequest: BatchProtectRequest, opts: PostBatchProtectRequestOptions = {}) {
    super();
    this.batchProtectRequest = batchProtectRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.batchProtectRequest === undefined || this.batchProtectRequest === null) {
      missing.push('batchProtectRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostBatchProtectRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/batch/protect';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.batchProtectRequest === undefined || this.batchProtectRequest === null) {
      return null;
    }
    return toJSONValue(this.batchProtectRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
