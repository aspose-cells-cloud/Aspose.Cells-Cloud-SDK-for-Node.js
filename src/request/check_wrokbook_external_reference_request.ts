// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CheckExternalReferenceOptions from '../model/check_external_reference_options.js';

/**
 * CheckWrokbookExternalReferenceRequest - POST /v3.0/cells/checkexternalreference
 */
export interface CheckWrokbookExternalReferenceRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class CheckWrokbookExternalReferenceRequest extends RequestOption {
  checkExternalReferenceOptions: CheckExternalReferenceOptions;

  constructor(checkExternalReferenceOptions: CheckExternalReferenceOptions, opts: CheckWrokbookExternalReferenceRequestOptions = {}) {
    super();
    this.checkExternalReferenceOptions = checkExternalReferenceOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.checkExternalReferenceOptions === undefined || this.checkExternalReferenceOptions === null) {
      missing.push('checkExternalReferenceOptions');
    }
    if (missing.length > 0) {
      throw new Error('CheckWrokbookExternalReferenceRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/checkexternalreference';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.checkExternalReferenceOptions === undefined || this.checkExternalReferenceOptions === null) {
      return null;
    }
    return toJSONValue(this.checkExternalReferenceOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
