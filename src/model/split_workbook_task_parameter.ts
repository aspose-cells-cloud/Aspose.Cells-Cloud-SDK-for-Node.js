// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';

/**
 * SplitWorkbookTaskParameter
 *
 * Represents split workbook task parameter.
 */
export interface SplitWorkbookTaskParameterInit extends TaskParameterInit {
  /** Represents data source of task object. */
  workbook?: FileSource;
  /** Represents data source of task object. */
  destinationFilePosition?: FileSource;
  /** Represents destination data source. */
  dataSource?: DataSource;
  /** Represents destination data source. */
  targetDataSource?: DataSource;
  /** Represents destination data file format. */
  destinationFileFormat?: string;
  /** SheetName /NewGuid */
  splitNameRule?: string;
  /** When destination file format is image , vertical resolution can not be null. */
  verticalResolution?: number;
  /** When destination file format is image , horizontal resolution can not be null. */
  horizontalResolution?: number;
}

export default class SplitWorkbookTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    workbook: 'Workbook',
    destinationFilePosition: 'DestinationFilePosition',
    dataSource: 'DataSource',
    targetDataSource: 'TargetDataSource',
    destinationFileFormat: 'DestinationFileFormat',
    splitNameRule: 'SplitNameRule',
    verticalResolution: 'VerticalResolution',
    horizontalResolution: 'HorizontalResolution',
  };
  declare workbook?: FileSource;
  declare destinationFilePosition?: FileSource;
  declare dataSource?: DataSource;
  declare targetDataSource?: DataSource;
  declare destinationFileFormat?: string;
  declare splitNameRule?: string;
  declare verticalResolution?: number;
  declare horizontalResolution?: number;

  constructor(init: SplitWorkbookTaskParameterInit = {}) {
    super(init);
    this.workbook = init.workbook;
    this.destinationFilePosition = init.destinationFilePosition;
    this.dataSource = init.dataSource;
    this.targetDataSource = init.targetDataSource;
    this.destinationFileFormat = init.destinationFileFormat;
    this.splitNameRule = init.splitNameRule;
    this.verticalResolution = init.verticalResolution;
    this.horizontalResolution = init.horizontalResolution;
  }
}
