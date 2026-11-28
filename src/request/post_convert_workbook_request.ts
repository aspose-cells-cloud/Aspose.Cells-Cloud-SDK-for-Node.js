// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ConvertWorkbookOptions from '../model/convert_workbook_options.js';

/**
 * PostConvertWorkbookRequest - POST /v3.0/cells/convertWorkbook
 */
export interface PostConvertWorkbookRequestOptions {
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostConvertWorkbookRequest extends RequestOption {
  convertWorkbookOptions: ConvertWorkbookOptions;
  fontsLocation?: string;

  constructor(convertWorkbookOptions: ConvertWorkbookOptions, opts: PostConvertWorkbookRequestOptions = {}) {
    super();
    this.convertWorkbookOptions = convertWorkbookOptions;
    this.fontsLocation = opts.fontsLocation;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.convertWorkbookOptions === undefined || this.convertWorkbookOptions === null) {
      missing.push('convertWorkbookOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostConvertWorkbookRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/convertWorkbook';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.fontsLocation !== undefined && this.fontsLocation !== null && this.fontsLocation !== '') {
      query['FontsLocation'] = String(this.fontsLocation);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.convertWorkbookOptions === undefined || this.convertWorkbookOptions === null) {
      return null;
    }
    return toJSONValue(this.convertWorkbookOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
