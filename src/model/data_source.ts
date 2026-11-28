// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DataSource
 *
 * Represents data source.
 */
export interface DataSourceInit {
  /** Represents data source type. */
  dataSourceType?: string;
  /** Represents data path. */
  dataPath?: string;
}

export default class DataSource extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSourceType: 'DataSourceType',
    dataPath: 'DataPath',
  };
  declare dataSourceType?: string;
  declare dataPath?: string;

  constructor(init: DataSourceInit = {}) {
    super();
    this.dataSourceType = init.dataSourceType;
    this.dataPath = init.dataPath;
  }
}
