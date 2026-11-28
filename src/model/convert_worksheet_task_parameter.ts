// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';

/**
 * ConvertWorksheetTaskParameter
 *
 * Represents convert worksheet task parameter.
 */
export interface ConvertWorksheetTaskParameterInit extends TaskParameterInit {
  /** Represents data source of task object. */
  dataSource?: DataSource;
  /** Represents data source of task object. */
  workbook?: FileSource;
  /** Represents worksheet. */
  sheet?: string;
  /** Represents destination data source. */
  targetDataSource?: DataSource;
  /** Represents destination data source. */
  target?: FileSource;
  /** Represents destination data format. */
  format?: string;
  /** Represents converted data area. */
  area?: string;
  /** Represents converted page index. */
  pageIndex?: number;
  /** Represents vertical resolution. */
  verticalResolution?: number;
  /** Represents horizontal resolution. */
  horizontalResolution?: number;
}

export default class ConvertWorksheetTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    workbook: 'Workbook',
    sheet: 'Sheet',
    targetDataSource: 'TargetDataSource',
    target: 'Target',
    format: 'Format',
    area: 'Area',
    pageIndex: 'PageIndex',
    verticalResolution: 'VerticalResolution',
    horizontalResolution: 'HorizontalResolution',
  };
  declare dataSource?: DataSource;
  declare workbook?: FileSource;
  declare sheet?: string;
  declare targetDataSource?: DataSource;
  declare target?: FileSource;
  declare format?: string;
  declare area?: string;
  declare pageIndex?: number;
  declare verticalResolution?: number;
  declare horizontalResolution?: number;

  constructor(init: ConvertWorksheetTaskParameterInit = {}) {
    super(init);
    this.dataSource = init.dataSource;
    this.workbook = init.workbook;
    this.sheet = init.sheet;
    this.targetDataSource = init.targetDataSource;
    this.target = init.target;
    this.format = init.format;
    this.area = init.area;
    this.pageIndex = init.pageIndex;
    this.verticalResolution = init.verticalResolution;
    this.horizontalResolution = init.horizontalResolution;
  }
}
