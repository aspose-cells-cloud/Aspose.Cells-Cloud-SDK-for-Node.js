// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * DataOutputLocation
 */
export interface DataOutputLocationInit {
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  worksheet?: string;
  beginRowIndex?: number;
  beginColumnIndex?: number;
}

export default class DataOutputLocation extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    worksheet: 'Worksheet',
    beginRowIndex: 'BeginRowIndex',
    beginColumnIndex: 'BeginColumnIndex',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare worksheet?: string;
  declare beginRowIndex?: number;
  declare beginColumnIndex?: number;

  constructor(init: DataOutputLocationInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.worksheet = init.worksheet;
    this.beginRowIndex = init.beginRowIndex;
    this.beginColumnIndex = init.beginColumnIndex;
  }
}
