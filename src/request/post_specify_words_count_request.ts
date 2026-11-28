// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type SpecifyWordsCountOptions from '../model/specify_words_count_options.js';

/**
 * PostSpecifyWordsCountRequest - POST /v3.0/cells/specifywordscount
 */
export interface PostSpecifyWordsCountRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostSpecifyWordsCountRequest extends RequestOption {
  specifyWordsCountOptions: SpecifyWordsCountOptions;

  constructor(specifyWordsCountOptions: SpecifyWordsCountOptions, opts: PostSpecifyWordsCountRequestOptions = {}) {
    super();
    this.specifyWordsCountOptions = specifyWordsCountOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.specifyWordsCountOptions === undefined || this.specifyWordsCountOptions === null) {
      missing.push('specifyWordsCountOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostSpecifyWordsCountRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/specifywordscount';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.specifyWordsCountOptions === undefined || this.specifyWordsCountOptions === null) {
      return null;
    }
    return toJSONValue(this.specifyWordsCountOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
