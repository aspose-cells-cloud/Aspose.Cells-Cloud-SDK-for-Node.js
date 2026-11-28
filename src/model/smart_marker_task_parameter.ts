// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type DataSource from './data_source.js';
import type FileSource from './file_source.js';

/**
 * SmartMarkerTaskParameter
 *
 * Represents smart marker task parameter.
 */
export interface SmartMarkerTaskParameterInit extends TaskParameterInit {
  /** Represents data source of task object. */
  sourceWorkbook?: FileSource;
  /** Represents data source of task object. */
  destinationWorkbook?: FileSource;
  /** Represents xml file. */
  xmlFile?: FileSource;
  /** Represents destination data source. */
  dataSource?: DataSource;
  /** Represents destination data source. */
  targetDataSource?: DataSource;
  /** Represents xml file. */
  xMLFileDataSource?: DataSource;
}

export default class SmartMarkerTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sourceWorkbook: 'SourceWorkbook',
    destinationWorkbook: 'DestinationWorkbook',
    xmlFile: 'xmlFile',
    dataSource: 'DataSource',
    targetDataSource: 'TargetDataSource',
    xMLFileDataSource: 'XMLFileDataSource',
  };
  declare sourceWorkbook?: FileSource;
  declare destinationWorkbook?: FileSource;
  declare xmlFile?: FileSource;
  declare dataSource?: DataSource;
  declare targetDataSource?: DataSource;
  declare xMLFileDataSource?: DataSource;

  constructor(init: SmartMarkerTaskParameterInit = {}) {
    super(init);
    this.sourceWorkbook = init.sourceWorkbook;
    this.destinationWorkbook = init.destinationWorkbook;
    this.xmlFile = init.xmlFile;
    this.dataSource = init.dataSource;
    this.targetDataSource = init.targetDataSource;
    this.xMLFileDataSource = init.xMLFileDataSource;
  }
}
