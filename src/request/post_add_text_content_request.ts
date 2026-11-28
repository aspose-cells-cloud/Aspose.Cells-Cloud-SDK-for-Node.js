// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type AddTextOptions from '../model/add_text_options.js';

/**
 * PostAddTextContentRequest - POST /v3.0/cells/addtext
 */
export interface PostAddTextContentRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostAddTextContentRequest extends RequestOption {
  addTextOptions: AddTextOptions;

  constructor(addTextOptions: AddTextOptions, opts: PostAddTextContentRequestOptions = {}) {
    super();
    this.addTextOptions = addTextOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.addTextOptions === undefined || this.addTextOptions === null) {
      missing.push('addTextOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostAddTextContentRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/addtext';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.addTextOptions === undefined || this.addTextOptions === null) {
      return null;
    }
    return toJSONValue(this.addTextOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
