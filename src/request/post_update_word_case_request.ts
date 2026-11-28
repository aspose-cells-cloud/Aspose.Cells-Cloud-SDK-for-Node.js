// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type WordCaseOptions from '../model/word_case_options.js';

/**
 * PostUpdateWordCaseRequest - POST /v3.0/cells/updatewordcase
 */
export interface PostUpdateWordCaseRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostUpdateWordCaseRequest extends RequestOption {
  wordCaseOptions: WordCaseOptions;

  constructor(wordCaseOptions: WordCaseOptions, opts: PostUpdateWordCaseRequestOptions = {}) {
    super();
    this.wordCaseOptions = wordCaseOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.wordCaseOptions === undefined || this.wordCaseOptions === null) {
      missing.push('wordCaseOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostUpdateWordCaseRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/updatewordcase';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.wordCaseOptions === undefined || this.wordCaseOptions === null) {
      return null;
    }
    return toJSONValue(this.wordCaseOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
