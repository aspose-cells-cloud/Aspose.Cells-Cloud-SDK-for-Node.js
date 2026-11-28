// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetPivotTableRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/pivottables
 */
export interface PutWorksheetPivotTableRequestOptions {
  /** The cell in the upper-left corner of the destination range for the PivotTable report. */
  destCellName?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** The data for the new PivotTable cache. */
  sourceData?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** The name of the new PivotTable. */
  tableName?: string;
  /** Indicates whether using same data source when another existing PivotTable has used this data source. If the property is true, it will save memory. */
  useSameSource?: boolean;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetPivotTableRequest extends RequestOption {
  name: string;
  sheetName: string;
  destCellName?: string;
  folder?: string;
  sourceData?: string;
  storageName?: string;
  tableName?: string;
  useSameSource?: boolean;

  constructor(name: string, sheetName: string, opts: PutWorksheetPivotTableRequestOptions = {}) {
    super();
    this.name = name;
    this.sheetName = sheetName;
    this.destCellName = opts.destCellName;
    this.folder = opts.folder;
    this.sourceData = opts.sourceData;
    this.storageName = opts.storageName;
    this.tableName = opts.tableName;
    this.useSameSource = opts.useSameSource;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetPivotTableRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/pivottables';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.sourceData !== undefined && this.sourceData !== null && this.sourceData !== '') {
      query['sourceData'] = String(this.sourceData);
    }
    if (this.destCellName !== undefined && this.destCellName !== null && this.destCellName !== '') {
      query['destCellName'] = String(this.destCellName);
    }
    if (this.tableName !== undefined && this.tableName !== null && this.tableName !== '') {
      query['tableName'] = String(this.tableName);
    }
    if (this.useSameSource !== undefined && this.useSameSource !== null) {
      query['useSameSource'] = String(this.useSameSource);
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
