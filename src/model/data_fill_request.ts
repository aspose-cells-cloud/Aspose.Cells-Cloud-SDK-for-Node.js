// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataFill from './data_fill.js';
import type FileInfo from './file_info.js';

/**
 * DataFillRequest
 *
 * I'm happy to help! Please provide the features you would like me to summarize.
 */
export interface DataFillRequestInit {
  /** Spreadsheet files that require data fulling. */
  file?: FileInfo;
  /** finish to data cleansing, outfile`s file format. */
  outFileFormat?: string;
  /** Whether check restriction of Spreadsheet file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The regional settings for workbook. */
  region?: string;
  /** Fill data default value. */
  dataFill?: DataFill;
}

export default class DataFillRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    file: 'File',
    outFileFormat: 'OutFileFormat',
    checkExcelRestriction: 'CheckExcelRestriction',
    region: 'Region',
    dataFill: 'DataFill',
  };
  declare file?: FileInfo;
  declare outFileFormat?: string;
  declare checkExcelRestriction?: boolean;
  declare region?: string;
  declare dataFill?: DataFill;

  constructor(init: DataFillRequestInit = {}) {
    super();
    this.file = init.file;
    this.outFileFormat = init.outFileFormat;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.region = init.region;
    this.dataFill = init.dataFill;
  }
}
