// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type DataTransformationRequest from '../model/data_transformation_request.js';

/**
 * PostDataTransformationRequest - POST /v3.0/cells/datatransformation
 */
export interface PostDataTransformationRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostDataTransformationRequest extends RequestOption {
  dataTransformationRequest: DataTransformationRequest;

  constructor(dataTransformationRequest: DataTransformationRequest, opts: PostDataTransformationRequestOptions = {}) {
    super();
    this.dataTransformationRequest = dataTransformationRequest;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.dataTransformationRequest === undefined || this.dataTransformationRequest === null) {
      missing.push('dataTransformationRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostDataTransformationRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/datatransformation';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.dataTransformationRequest === undefined || this.dataTransformationRequest === null) {
      return null;
    }
    return toJSONValue(this.dataTransformationRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
