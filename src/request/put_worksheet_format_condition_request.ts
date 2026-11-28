// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetFormatConditionRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/conditionalFormattings/{index}
 */
export interface PutWorksheetFormatConditionRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetFormatConditionRequest extends RequestOption {
  cellArea: string;
  formula1: string;
  formula2: string;
  index: number;
  name: string;
  operatorType: string;
  sheetName: string;
  type: string;
  folder?: string;
  storageName?: string;

  constructor(cellArea: string, formula1: string, formula2: string, index: number, name: string, operatorType: string, sheetName: string, type: string, opts: PutWorksheetFormatConditionRequestOptions = {}) {
    super();
    this.cellArea = cellArea;
    this.formula1 = formula1;
    this.formula2 = formula2;
    this.index = index;
    this.name = name;
    this.operatorType = operatorType;
    this.sheetName = sheetName;
    this.type = type;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.cellArea === undefined || this.cellArea === null) {
      missing.push('cellArea');
    }
    if (this.formula1 === undefined || this.formula1 === null) {
      missing.push('formula1');
    }
    if (this.formula2 === undefined || this.formula2 === null) {
      missing.push('formula2');
    }
    if (this.index === undefined || this.index === null) {
      missing.push('index');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.operatorType === undefined || this.operatorType === null) {
      missing.push('operatorType');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (this.type === undefined || this.type === null) {
      missing.push('type');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetFormatConditionRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/conditionalFormattings/{index}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    path = path.replace('{index}', encodeURIComponent(String(this.index ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['cellArea'] = String(this.cellArea ?? '');
    query['type'] = String(this.type ?? '');
    query['operatorType'] = String(this.operatorType ?? '');
    query['formula1'] = String(this.formula1 ?? '');
    query['formula2'] = String(this.formula2 ?? '');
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
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
