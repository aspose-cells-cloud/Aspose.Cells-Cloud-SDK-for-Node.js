// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type ScopeOptions from './scope_options.js';

/**
 * ConvertTextOptions
 *
 * Class summary: The features of the new smartphone include a high-resolution display, multiple camera lenses for versatile photography, a fast processor for seamless performance, and a larger battery for extended usage time.
 */
export interface ConvertTextOptionsInit extends BaseOperateOptionsInit {
  /** The class has a public property called "Name" of type string that can be accessed and modified. */
  name?: string;
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  /** Specifies the range of cells within the worksheet where the spreadsheet operations will be performed. This parameter allows users to define the exact area to be processed, ensuring that operations are applied only to the designated cells. */
  scopeOptions?: ScopeOptions;
  convertTextType?: string;
  sourceCharacters?: string;
  targetCharacters?: string;
}

export default class ConvertTextOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    scopeOptions: 'ScopeOptions',
    convertTextType: 'ConvertTextType',
    sourceCharacters: 'SourceCharacters',
    targetCharacters: 'TargetCharacters',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare scopeOptions?: ScopeOptions;
  declare convertTextType?: string;
  declare sourceCharacters?: string;
  declare targetCharacters?: string;

  constructor(init: ConvertTextOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.scopeOptions = init.scopeOptions;
    this.convertTextType = init.convertTextType;
    this.sourceCharacters = init.sourceCharacters;
    this.targetCharacters = init.targetCharacters;
  }
}
