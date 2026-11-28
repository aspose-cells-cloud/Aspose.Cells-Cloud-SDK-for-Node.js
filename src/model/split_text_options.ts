// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * SplitTextOptions
 *
 * Appliance features: 1. Automatic defrost system 2. Energy-efficient LED lighting 3. Adjustable glass shelves 4. Ice and water dispenser with filtration system
 */
export interface SplitTextOptionsInit extends BaseOperateOptionsInit {
  /** The property "Name" is a publicly accessible and overridable property of type string in the class. */
  name?: string;
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  worksheet?: string;
  range?: string;
  splitDelimitersType?: string;
  customDelimiter?: string;
  keepDelimitersInResultingCells?: boolean;
  keepDelimitersPosition?: string;
  howToSplit?: string;
}

export default class SplitTextOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    worksheet: 'Worksheet',
    range: 'Range',
    splitDelimitersType: 'SplitDelimitersType',
    customDelimiter: 'CustomDelimiter',
    keepDelimitersInResultingCells: 'KeepDelimitersInResultingCells',
    keepDelimitersPosition: 'KeepDelimitersPosition',
    howToSplit: 'HowToSplit',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare worksheet?: string;
  declare range?: string;
  declare splitDelimitersType?: string;
  declare customDelimiter?: string;
  declare keepDelimitersInResultingCells?: boolean;
  declare keepDelimitersPosition?: string;
  declare howToSplit?: string;

  constructor(init: SplitTextOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.worksheet = init.worksheet;
    this.range = init.range;
    this.splitDelimitersType = init.splitDelimitersType;
    this.customDelimiter = init.customDelimiter;
    this.keepDelimitersInResultingCells = init.keepDelimitersInResultingCells;
    this.keepDelimitersPosition = init.keepDelimitersPosition;
    this.howToSplit = init.howToSplit;
  }
}
