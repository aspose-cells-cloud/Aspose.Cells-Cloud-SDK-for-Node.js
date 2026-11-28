// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * CharacterCountOptions
 *
 * Character Count Options.
 */
export interface CharacterCountOptionsInit {
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
}

export default class CharacterCountOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;

  constructor(init: CharacterCountOptionsInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
  }
}
