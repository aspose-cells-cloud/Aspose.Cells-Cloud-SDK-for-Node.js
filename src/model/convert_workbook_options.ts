// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type PageSetup from './page_setup.js';
import type SaveOptions from './save_options.js';

/**
 * ConvertWorkbookOptions
 */
export interface ConvertWorkbookOptionsInit extends BaseOperateOptionsInit {
  /** The class has a public property named "Name" with a getter and setter method. */
  name?: string;
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  pageSetup?: PageSetup;
  saveOptions?: SaveOptions;
  convertFormat?: string;
  checkExcelRestriction?: boolean;
}

export default class ConvertWorkbookOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    pageSetup: 'PageSetup',
    saveOptions: 'SaveOptions',
    convertFormat: 'ConvertFormat',
    checkExcelRestriction: 'CheckExcelRestriction',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare pageSetup?: PageSetup;
  declare saveOptions?: SaveOptions;
  declare convertFormat?: string;
  declare checkExcelRestriction?: boolean;

  constructor(init: ConvertWorkbookOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.pageSetup = init.pageSetup;
    this.saveOptions = init.saveOptions;
    this.convertFormat = init.convertFormat;
    this.checkExcelRestriction = init.checkExcelRestriction;
  }
}
