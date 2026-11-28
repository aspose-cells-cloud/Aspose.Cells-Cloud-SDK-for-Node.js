// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ConvertTextOptions from '../model/convert_text_options.js';

/**
 * PostConvertTextRequest - POST /v3.0/cells/converttext
 */
export interface PostConvertTextRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostConvertTextRequest extends RequestOption {
  convertTextOptions: ConvertTextOptions;

  constructor(convertTextOptions: ConvertTextOptions, opts: PostConvertTextRequestOptions = {}) {
    super();
    this.convertTextOptions = convertTextOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.convertTextOptions === undefined || this.convertTextOptions === null) {
      missing.push('convertTextOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostConvertTextRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/converttext';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.convertTextOptions === undefined || this.convertTextOptions === null) {
      return null;
    }
    return toJSONValue(this.convertTextOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
