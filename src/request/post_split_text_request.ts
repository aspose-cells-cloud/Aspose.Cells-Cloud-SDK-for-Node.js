// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type SplitTextOptions from '../model/split_text_options.js';

/**
 * PostSplitTextRequest - POST /v3.0/cells/splittext
 */
export interface PostSplitTextRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostSplitTextRequest extends RequestOption {
  splitTextOptions: SplitTextOptions;

  constructor(splitTextOptions: SplitTextOptions, opts: PostSplitTextRequestOptions = {}) {
    super();
    this.splitTextOptions = splitTextOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.splitTextOptions === undefined || this.splitTextOptions === null) {
      missing.push('splitTextOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostSplitTextRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/splittext';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.splitTextOptions === undefined || this.splitTextOptions === null) {
      return null;
    }
    return toJSONValue(this.splitTextOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
