// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * ExtractTextOptions
 *
 * I'm happy to help! Could you please provide me with the features you would like me to summarize for you?
 */
export interface ExtractTextOptionsInit extends BaseOperateOptionsInit {
  /** This class has a public property for storing and retrieving a name value. */
  name?: string;
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  worksheet?: string;
  range?: string;
  extractTextType?: string;
  beforeText?: string;
  afterText?: string;
  beforePosition?: number;
  afterPosition?: number;
  outPositionRange?: string;
}

export default class ExtractTextOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    worksheet: 'Worksheet',
    range: 'Range',
    extractTextType: 'ExtractTextType',
    beforeText: 'BeforeText',
    afterText: 'AfterText',
    beforePosition: 'BeforePosition',
    afterPosition: 'AfterPosition',
    outPositionRange: 'OutPositionRange',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare worksheet?: string;
  declare range?: string;
  declare extractTextType?: string;
  declare beforeText?: string;
  declare afterText?: string;
  declare beforePosition?: number;
  declare afterPosition?: number;
  declare outPositionRange?: string;

  constructor(init: ExtractTextOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.worksheet = init.worksheet;
    this.range = init.range;
    this.extractTextType = init.extractTextType;
    this.beforeText = init.beforeText;
    this.afterText = init.afterText;
    this.beforePosition = init.beforePosition;
    this.afterPosition = init.afterPosition;
    this.outPositionRange = init.outPositionRange;
  }
}
