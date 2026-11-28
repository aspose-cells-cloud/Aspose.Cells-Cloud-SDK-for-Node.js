// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type RemoveDuplicatesOptions from '../model/remove_duplicates_options.js';

/**
 * PostRemoveDuplicatesRequest - POST /v3.0/cells/removeduplicates
 */
export interface PostRemoveDuplicatesRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostRemoveDuplicatesRequest extends RequestOption {
  removeDuplicatesOptions: RemoveDuplicatesOptions;

  constructor(removeDuplicatesOptions: RemoveDuplicatesOptions, opts: PostRemoveDuplicatesRequestOptions = {}) {
    super();
    this.removeDuplicatesOptions = removeDuplicatesOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.removeDuplicatesOptions === undefined || this.removeDuplicatesOptions === null) {
      missing.push('removeDuplicatesOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostRemoveDuplicatesRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/removeduplicates';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.removeDuplicatesOptions === undefined || this.removeDuplicatesOptions === null) {
      return null;
    }
    return toJSONValue(this.removeDuplicatesOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
