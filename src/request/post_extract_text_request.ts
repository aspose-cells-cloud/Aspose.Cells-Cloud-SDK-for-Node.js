// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ExtractTextOptions from '../model/extract_text_options.js';

/**
 * PostExtractTextRequest - POST /v3.0/cells/extracttext
 */
export interface PostExtractTextRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostExtractTextRequest extends RequestOption {
  extractTextOptions: ExtractTextOptions;

  constructor(extractTextOptions: ExtractTextOptions, opts: PostExtractTextRequestOptions = {}) {
    super();
    this.extractTextOptions = extractTextOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.extractTextOptions === undefined || this.extractTextOptions === null) {
      missing.push('extractTextOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostExtractTextRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/extracttext';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.extractTextOptions === undefined || this.extractTextOptions === null) {
      return null;
    }
    return toJSONValue(this.extractTextOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
