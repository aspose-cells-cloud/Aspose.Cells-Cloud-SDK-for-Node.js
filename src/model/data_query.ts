// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataItem from './data_item.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * DataQuery
 *
 * Data query.
 */
export interface DataQueryInit {
  /** Define a name for data query. Unique identification. */
  name?: string;
  /** The specific data object type. When the value is File, DataItem is invalid. */
  dataSourceDataType?: string;
  /** Indicates the source of the mount data. */
  dataSource?: DataSource;
  /** When data souce is request files, FileInfo store the contents of the file. */
  fileInfo?: FileInfo;
  /** The specific data object type and name. */
  dataItem?: DataItem;
}

export default class DataQuery extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSourceDataType: 'DataSourceDataType',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    dataItem: 'DataItem',
  };
  declare name?: string;
  declare dataSourceDataType?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare dataItem?: DataItem;

  constructor(init: DataQueryInit = {}) {
    super();
    this.name = init.name;
    this.dataSourceDataType = init.dataSourceDataType;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.dataItem = init.dataItem;
  }
}
