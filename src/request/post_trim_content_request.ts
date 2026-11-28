// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type TrimContentOptions from '../model/trim_content_options.js';

/**
 * PostTrimContentRequest - POST /v3.0/cells/trimcontent
 */
export interface PostTrimContentRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostTrimContentRequest extends RequestOption {
  trimContentOptions: TrimContentOptions;

  constructor(trimContentOptions: TrimContentOptions, opts: PostTrimContentRequestOptions = {}) {
    super();
    this.trimContentOptions = trimContentOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.trimContentOptions === undefined || this.trimContentOptions === null) {
      missing.push('trimContentOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostTrimContentRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/trimcontent';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.trimContentOptions === undefined || this.trimContentOptions === null) {
      return null;
    }
    return toJSONValue(this.trimContentOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
