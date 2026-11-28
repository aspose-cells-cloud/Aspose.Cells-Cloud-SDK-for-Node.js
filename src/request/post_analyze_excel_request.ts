// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type AnalyzeExcelRequest from '../model/analyze_excel_request.js';

/**
 * PostAnalyzeExcelRequest - POST /v3.0/cells/analyze
 */
export interface PostAnalyzeExcelRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostAnalyzeExcelRequest extends RequestOption {
  analyzeExcelRequest: AnalyzeExcelRequest;

  constructor(analyzeExcelRequest: AnalyzeExcelRequest, opts: PostAnalyzeExcelRequestOptions = {}) {
    super();
    this.analyzeExcelRequest = analyzeExcelRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.analyzeExcelRequest === undefined || this.analyzeExcelRequest === null) {
      missing.push('analyzeExcelRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostAnalyzeExcelRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/analyze';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.analyzeExcelRequest === undefined || this.analyzeExcelRequest === null) {
      return null;
    }
    return toJSONValue(this.analyzeExcelRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
