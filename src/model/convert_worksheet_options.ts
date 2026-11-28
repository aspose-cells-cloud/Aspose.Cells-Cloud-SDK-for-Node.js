// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type ImageOrPrintOptions from './image_or_print_options.js';
import type PageSetup from './page_setup.js';

/**
 * ConvertWorksheetOptions
 */
export interface ConvertWorksheetOptionsInit extends BaseOperateOptionsInit {
  /** The class has a public property named "Name" with a getter and setter method. */
  name?: string;
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  worksheetName?: string;
  pageSetup?: PageSetup;
  imageOrPrintOptions?: ImageOrPrintOptions;
  convertFormat?: string;
  checkExcelRestriction?: boolean;
  region?: string;
}

export default class ConvertWorksheetOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    worksheetName: 'WorksheetName',
    pageSetup: 'PageSetup',
    imageOrPrintOptions: 'ImageOrPrintOptions',
    convertFormat: 'ConvertFormat',
    checkExcelRestriction: 'CheckExcelRestriction',
    region: 'Region',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare worksheetName?: string;
  declare pageSetup?: PageSetup;
  declare imageOrPrintOptions?: ImageOrPrintOptions;
  declare convertFormat?: string;
  declare checkExcelRestriction?: boolean;
  declare region?: string;

  constructor(init: ConvertWorksheetOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.worksheetName = init.worksheetName;
    this.pageSetup = init.pageSetup;
    this.imageOrPrintOptions = init.imageOrPrintOptions;
    this.convertFormat = init.convertFormat;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.region = init.region;
  }
}
