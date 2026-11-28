// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type WordsCountOptions from '../model/words_count_options.js';

/**
 * PostWordsCountRequest - POST /v3.0/cells/wordscount
 */
export interface PostWordsCountRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWordsCountRequest extends RequestOption {
  wordsCountOptions: WordsCountOptions;

  constructor(wordsCountOptions: WordsCountOptions, opts: PostWordsCountRequestOptions = {}) {
    super();
    this.wordsCountOptions = wordsCountOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.wordsCountOptions === undefined || this.wordsCountOptions === null) {
      missing.push('wordsCountOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostWordsCountRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/wordscount';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.wordsCountOptions === undefined || this.wordsCountOptions === null) {
      return null;
    }
    return toJSONValue(this.wordsCountOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
