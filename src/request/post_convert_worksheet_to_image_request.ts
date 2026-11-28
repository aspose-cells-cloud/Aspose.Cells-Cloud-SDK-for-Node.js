// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ConvertWorksheetOptions from '../model/convert_worksheet_options.js';

/**
 * PostConvertWorksheetToImageRequest - POST /v3.0/cells/convertWorksheetToImage
 */
export interface PostConvertWorksheetToImageRequestOptions {
  /** Use Custom fonts. */
  fontsLocation?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostConvertWorksheetToImageRequest extends RequestOption {
  convertWorksheetOptions: ConvertWorksheetOptions;
  fontsLocation?: string;

  constructor(convertWorksheetOptions: ConvertWorksheetOptions, opts: PostConvertWorksheetToImageRequestOptions = {}) {
    super();
    this.convertWorksheetOptions = convertWorksheetOptions;
    this.fontsLocation = opts.fontsLocation;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.convertWorksheetOptions === undefined || this.convertWorksheetOptions === null) {
      missing.push('convertWorksheetOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostConvertWorksheetToImageRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/convertWorksheetToImage';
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
    if (this.convertWorksheetOptions === undefined || this.convertWorksheetOptions === null) {
      return null;
    }
    return toJSONValue(this.convertWorksheetOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
