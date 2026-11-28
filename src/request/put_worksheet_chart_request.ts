// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * PutWorksheetChartRequest - PUT /v3.0/cells/{name}/worksheets/{sheetName}/charts
 */
export interface PutWorksheetChartRequestOptions {
  /** Specify the values from which to plot the data series. */
  area?: string;
  /** Get or set the range of category axis values. It can be a range of cells (e.g., "D1:E10"). */
  categoryData?: string;
  /** Represents the specified chart's data label values display behavior. True to display the values, False to hide them. */
  dataLabels?: boolean;
  /** Represents data label position (Center/InsideBase/InsideEnd/OutsideEnd/Above/Below/Left/Right/BestFit/Moved). */
  dataLabelsPosition?: string;
  /** The folder where the file is situated. */
  folder?: string;
  /** Specify whether to auto-update the serial name. */
  isAutoGetSerialName?: boolean;
  /** Specify whether to plot the series from a range of cell values by row or by column. */
  isVertical?: boolean;
  /** Lower-left column for the new chart. */
  lowerRightColumn?: number;
  /** Lower-left row for the new chart. */
  lowerRightRow?: number;
  /** The pivot table name. */
  pivotTableName?: string;
  /** The source is the data of the pivotTable. If PivotSource is not empty, the chart is a PivotChart. */
  pivotTableSheet?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Specify the chart title name. */
  title?: string;
  /** Upper-left column for the new chart. */
  upperLeftColumn?: number;
  /** Upper-left row for the new chart. */
  upperLeftRow?: number;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PutWorksheetChartRequest extends RequestOption {
  chartType: string;
  name: string;
  sheetName: string;
  area?: string;
  categoryData?: string;
  dataLabels?: boolean;
  dataLabelsPosition?: string;
  folder?: string;
  isAutoGetSerialName?: boolean;
  isVertical?: boolean;
  lowerRightColumn?: number;
  lowerRightRow?: number;
  pivotTableName?: string;
  pivotTableSheet?: string;
  storageName?: string;
  title?: string;
  upperLeftColumn?: number;
  upperLeftRow?: number;

  constructor(chartType: string, name: string, sheetName: string, opts: PutWorksheetChartRequestOptions = {}) {
    super();
    this.chartType = chartType;
    this.name = name;
    this.sheetName = sheetName;
    this.area = opts.area;
    this.categoryData = opts.categoryData;
    this.dataLabels = opts.dataLabels;
    this.dataLabelsPosition = opts.dataLabelsPosition;
    this.folder = opts.folder;
    this.isAutoGetSerialName = opts.isAutoGetSerialName;
    this.isVertical = opts.isVertical;
    this.lowerRightColumn = opts.lowerRightColumn;
    this.lowerRightRow = opts.lowerRightRow;
    this.pivotTableName = opts.pivotTableName;
    this.pivotTableSheet = opts.pivotTableSheet;
    this.storageName = opts.storageName;
    this.title = opts.title;
    this.upperLeftColumn = opts.upperLeftColumn;
    this.upperLeftRow = opts.upperLeftRow;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.chartType === undefined || this.chartType === null) {
      missing.push('chartType');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.sheetName === undefined || this.sheetName === null) {
      missing.push('sheetName');
    }
    if (missing.length > 0) {
      throw new Error('PutWorksheetChartRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/worksheets/{sheetName}/charts';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{sheetName}', encodeURIComponent(String(this.sheetName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    query['chartType'] = String(this.chartType ?? '');
    if (this.upperLeftRow !== undefined && this.upperLeftRow !== null) {
      query['upperLeftRow'] = String(this.upperLeftRow);
    }
    if (this.upperLeftColumn !== undefined && this.upperLeftColumn !== null) {
      query['upperLeftColumn'] = String(this.upperLeftColumn);
    }
    if (this.lowerRightRow !== undefined && this.lowerRightRow !== null) {
      query['lowerRightRow'] = String(this.lowerRightRow);
    }
    if (this.lowerRightColumn !== undefined && this.lowerRightColumn !== null) {
      query['lowerRightColumn'] = String(this.lowerRightColumn);
    }
    if (this.area !== undefined && this.area !== null && this.area !== '') {
      query['area'] = String(this.area);
    }
    if (this.isVertical !== undefined && this.isVertical !== null) {
      query['isVertical'] = String(this.isVertical);
    }
    if (this.categoryData !== undefined && this.categoryData !== null && this.categoryData !== '') {
      query['categoryData'] = String(this.categoryData);
    }
    if (this.isAutoGetSerialName !== undefined && this.isAutoGetSerialName !== null) {
      query['isAutoGetSerialName'] = String(this.isAutoGetSerialName);
    }
    if (this.title !== undefined && this.title !== null && this.title !== '') {
      query['title'] = String(this.title);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.dataLabels !== undefined && this.dataLabels !== null) {
      query['dataLabels'] = String(this.dataLabels);
    }
    if (this.dataLabelsPosition !== undefined && this.dataLabelsPosition !== null && this.dataLabelsPosition !== '') {
      query['dataLabelsPosition'] = String(this.dataLabelsPosition);
    }
    if (this.pivotTableSheet !== undefined && this.pivotTableSheet !== null && this.pivotTableSheet !== '') {
      query['pivotTableSheet'] = String(this.pivotTableSheet);
    }
    if (this.pivotTableName !== undefined && this.pivotTableName !== null && this.pivotTableName !== '') {
      query['pivotTableName'] = String(this.pivotTableName);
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
