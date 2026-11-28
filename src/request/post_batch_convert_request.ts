// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type BatchConvertRequest from '../model/batch_convert_request.js';

/**
 * PostBatchConvertRequest - POST /v3.0/cells/batch/convert
 */
export interface PostBatchConvertRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostBatchConvertRequest extends RequestOption {
  batchConvertRequest: BatchConvertRequest;

  constructor(batchConvertRequest: BatchConvertRequest, opts: PostBatchConvertRequestOptions = {}) {
    super();
    this.batchConvertRequest = batchConvertRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.batchConvertRequest === undefined || this.batchConvertRequest === null) {
      missing.push('batchConvertRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostBatchConvertRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/batch/convert';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.batchConvertRequest === undefined || this.batchConvertRequest === null) {
      return null;
    }
    return toJSONValue(this.batchConvertRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
