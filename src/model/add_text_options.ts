// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type ScopeOptions from './scope_options.js';

/**
 * AddTextOptions
 *
 * Class summary: The features of this class include hands-on learning activities, group projects, interactive discussions, guest speakers, and field trips to real-world applications.
 */
export interface AddTextOptionsInit extends BaseOperateOptionsInit {
  /** The class has a public property named "Name" with a getter and setter method. */
  name?: string;
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  /** Specifies the range of cells within the worksheet where the spreadsheet operations will be performed. This parameter allows users to define the exact area to be processed, ensuring that operations are applied only to the designated cells. */
  scopeOptions?: ScopeOptions;
  /** Add text content. */
  text?: string;
  /** Represents where text should be inserted or selected in the spreadsheet. */
  selectPoistion?: string;
  /** Selected text of cell where text should be inserted or selected in the spreadsheet. */
  selectText?: string;
  /** Indicates whether empty cells should be skipped during processing. */
  skipEmptyCells?: boolean;
}

export default class AddTextOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    scopeOptions: 'ScopeOptions',
    text: 'Text',
    selectPoistion: 'SelectPoistion',
    selectText: 'SelectText',
    skipEmptyCells: 'SkipEmptyCells',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare scopeOptions?: ScopeOptions;
  declare text?: string;
  declare selectPoistion?: string;
  declare selectText?: string;
  declare skipEmptyCells?: boolean;

  constructor(init: AddTextOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.scopeOptions = init.scopeOptions;
    this.text = init.text;
    this.selectPoistion = init.selectPoistion;
    this.selectText = init.selectText;
    this.skipEmptyCells = init.skipEmptyCells;
  }
}
