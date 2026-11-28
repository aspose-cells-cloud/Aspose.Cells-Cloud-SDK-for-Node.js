// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type Hyperlink from '../model/hyperlink.js';

/**
 * PostWorksheetHyperlinkRequest - POST /v3.0/cells/{name}/worksheets/{sheetName}/hyperlinks/{hyperlinkIndex}
 */
export interface PostWorksheetHyperlinkRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorksheetHyperlinkRequest extends RequestOption {
  hyperlink: Hyperlink;
  hyperlinkIndex: number;
  name: string;
  sheetName: string;
  folder?: string;
  storageName?: string;

  constructor(hyperlink: Hyperlink, hyperlinkIndex: number, name: string, sheetName: string, opts: PostWorksheetHyperlinkRequestOptions = {}) {
    super();
    this.hyperlink = hyperlink;
    this.hyperlinkIndex = hyperlinkIndex;
    this.name = name;
    this.sheetName = sheetName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.hyperlink === undefined || this.hyperlink === null) {
      missing.push('hyperlink');
    }
    if (this.hyperlinkIndex === undefined || this.hyperlinkIndex === null) {
      missing.push('hyperlinkIndex');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PostWorksheetHyperlinkRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/hyperlinks/{hyperlinkIndex}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{hyperlinkIndex}', encodeURIComponent(String(this.hyperlinkIndex ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.hyperlink === undefined || this.hyperlink === null) {
      return null;
    }
    return toJSONValue(this.hyperlink);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
