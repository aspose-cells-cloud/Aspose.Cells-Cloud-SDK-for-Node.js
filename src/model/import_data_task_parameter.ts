// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';
import type ImportOption from './import_option.js';

/**
 * ImportDataTaskParameter
 *
 * Represents import data task parameter.
 */
export interface ImportDataTaskParameterInit extends TaskParameterInit {
  /** Represents data source of task object. */
  dataSource?: DataSource;
  /** Represents data source of task object. */
  workbook?: FileSource;
  /** Represents import option. */
  importOption?: ImportOption;
  /** Represents destination data source. */
  targetDataSource?: DataSource;
  /** Represents destination data source. */
  destinationWorkbook?: FileSource;
}

export default class ImportDataTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    workbook: 'Workbook',
    importOption: 'ImportOption',
    targetDataSource: 'TargetDataSource',
    destinationWorkbook: 'DestinationWorkbook',
  };
  declare dataSource?: DataSource;
  declare workbook?: FileSource;
  declare importOption?: ImportOption;
  declare targetDataSource?: DataSource;
  declare destinationWorkbook?: FileSource;

  constructor(init: ImportDataTaskParameterInit = {}) {
    super(init);
    this.dataSource = init.dataSource;
    this.workbook = init.workbook;
    this.importOption = init.importOption;
    this.targetDataSource = init.targetDataSource;
    this.destinationWorkbook = init.destinationWorkbook;
  }
}
