// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type ScopeOptions from './scope_options.js';

/**
 * RemoveDuplicatesOptions
 *
 * I'm here to help! Just let me know the features you would like me to summarize for you.
 */
export interface RemoveDuplicatesOptionsInit extends BaseOperateOptionsInit {
  /** The class has a public property "Name" of type string that can be both read and written. */
  name?: string;
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  /** Specifies the range of cells within the worksheet where the spreadsheet operations will be performed. This parameter allows users to define the exact area to be processed, ensuring that operations are applied only to the designated cells. */
  scopeOptions?: ScopeOptions;
}

export default class RemoveDuplicatesOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    scopeOptions: 'ScopeOptions',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare scopeOptions?: ScopeOptions;

  constructor(init: RemoveDuplicatesOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.scopeOptions = init.scopeOptions;
  }
}
