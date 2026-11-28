// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';
import type SaveOptions from './save_options.js';

/**
 * ConvertTaskParameter
 *
 * Represents convert task parameter.
 */
export interface ConvertTaskParameterInit extends TaskParameterInit {
  /** Represents data source of task object. */
  dataSource?: DataSource;
  /** Represents data source of task object. */
  workbook?: FileSource;
  /** Represents destination file. */
  destinationFile?: string;
  /** Represents Excel data region. */
  region?: string;
  /** Represents save options. */
  saveOptions?: SaveOptions;
}

export default class ConvertTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    workbook: 'Workbook',
    destinationFile: 'DestinationFile',
    region: 'Region',
    saveOptions: 'SaveOptions',
  };
  declare dataSource?: DataSource;
  declare workbook?: FileSource;
  declare destinationFile?: string;
  declare region?: string;
  declare saveOptions?: SaveOptions;

  constructor(init: ConvertTaskParameterInit = {}) {
    super(init);
    this.dataSource = init.dataSource;
    this.workbook = init.workbook;
    this.destinationFile = init.destinationFile;
    this.region = init.region;
    this.saveOptions = init.saveOptions;
  }
}
