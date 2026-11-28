// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataCleansing from './data_cleansing.js';
import type FileInfo from './file_info.js';

/**
 * DataCleansingRequest
 *
 * A data cleansing request for an Spreadsheet file.
 */
export interface DataCleansingRequestInit {
  /** Spreadsheet files that require data cleaning. */
  file?: FileInfo;
  /** Whether check restriction of Spreadsheet file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The regional settings for workbook. */
  region?: string;
  /** finish to data cleansing, outfile`s file format. */
  outFileFormat?: string;
  /** Data cleansing content */
  dataCleansing?: DataCleansing;
}

export default class DataCleansingRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    file: 'File',
    checkExcelRestriction: 'CheckExcelRestriction',
    region: 'Region',
    outFileFormat: 'OutFileFormat',
    dataCleansing: 'DataCleansing',
  };
  declare file?: FileInfo;
  declare checkExcelRestriction?: boolean;
  declare region?: string;
  declare outFileFormat?: string;
  declare dataCleansing?: DataCleansing;

  constructor(init: DataCleansingRequestInit = {}) {
    super();
    this.file = init.file;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.region = init.region;
    this.outFileFormat = init.outFileFormat;
    this.dataCleansing = init.dataCleansing;
  }
}
