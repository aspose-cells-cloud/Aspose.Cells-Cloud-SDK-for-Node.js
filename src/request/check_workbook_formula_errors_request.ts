// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CheckFormulaErrorOptions from '../model/check_formula_error_options.js';

/**
 * CheckWorkbookFormulaErrorsRequest - POST /v3.0/cells/checkformulaerrors
 */
export interface CheckWorkbookFormulaErrorsRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class CheckWorkbookFormulaErrorsRequest extends RequestOption {
  formulaErrorOptions: CheckFormulaErrorOptions;

  constructor(formulaErrorOptions: CheckFormulaErrorOptions, opts: CheckWorkbookFormulaErrorsRequestOptions = {}) {
    super();
    this.formulaErrorOptions = formulaErrorOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.formulaErrorOptions === undefined || this.formulaErrorOptions === null) {
      missing.push('formulaErrorOptions');
    }
    if (missing.length > 0) {
      throw new Error('CheckWorkbookFormulaErrorsRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/checkformulaerrors';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.formulaErrorOptions === undefined || this.formulaErrorOptions === null) {
      return null;
    }
    return toJSONValue(this.formulaErrorOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
