// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * CombinationSourceData
 */
export interface CombinationSourceDataInit {
  tag?: string;
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  worksheet?: string;
  tableName?: string;
  cellArea?: string;
  hasHeader?: boolean;
}

export default class CombinationSourceData extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    tag: 'Tag',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    worksheet: 'Worksheet',
    tableName: 'TableName',
    cellArea: 'CellArea',
    hasHeader: 'HasHeader',
  };
  declare tag?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare worksheet?: string;
  declare tableName?: string;
  declare cellArea?: string;
  declare hasHeader?: boolean;

  constructor(init: CombinationSourceDataInit = {}) {
    super();
    this.tag = init.tag;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.worksheet = init.worksheet;
    this.tableName = init.tableName;
    this.cellArea = init.cellArea;
    this.hasHeader = init.hasHeader;
  }
}
