// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DeleteIncompleteRowsRequest from '../model/delete_incomplete_rows_request.js';

/**
 * PostDeleteIncompleteRowsRequest - POST /v3.0/cells/deleteincompleterows
 */
export interface PostDeleteIncompleteRowsRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostDeleteIncompleteRowsRequest extends RequestOption {
  deleteIncompleteRowsRequest: DeleteIncompleteRowsRequest;

  constructor(deleteIncompleteRowsRequest: DeleteIncompleteRowsRequest, opts: PostDeleteIncompleteRowsRequestOptions = {}) {
    super();
    this.deleteIncompleteRowsRequest = deleteIncompleteRowsRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.deleteIncompleteRowsRequest === undefined || this.deleteIncompleteRowsRequest === null) {
      missing.push('deleteIncompleteRowsRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostDeleteIncompleteRowsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/deleteincompleterows';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.deleteIncompleteRowsRequest === undefined || this.deleteIncompleteRowsRequest === null) {
      return null;
    }
    return toJSONValue(this.deleteIncompleteRowsRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
