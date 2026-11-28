// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type BatchLockRequest from '../model/batch_lock_request.js';

/**
 * PostBatchUnlockRequest - POST /v3.0/cells/batch/unlock
 */
export interface PostBatchUnlockRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostBatchUnlockRequest extends RequestOption {
  batchLockRequest: BatchLockRequest;

  constructor(batchLockRequest: BatchLockRequest, opts: PostBatchUnlockRequestOptions = {}) {
    super();
    this.batchLockRequest = batchLockRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.batchLockRequest === undefined || this.batchLockRequest === null) {
      missing.push('batchLockRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostBatchUnlockRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/batch/unlock';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.batchLockRequest === undefined || this.batchLockRequest === null) {
      return null;
    }
    return toJSONValue(this.batchLockRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
