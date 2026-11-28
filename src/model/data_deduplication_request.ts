// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DeduplicationRegion from './deduplication_region.js';
import type FileInfo from './file_info.js';

/**
 * DataDeduplicationRequest
 */
export interface DataDeduplicationRequestInit {
  /** Spreadsheet files that require data fulling. */
  file?: FileInfo;
  /** This class has a property named "DeduplicationRegion" of type "DeduplicationRegion" with a default value of a new instance of the "DeduplicationRegion" class. */
  deduplicationRegion?: DeduplicationRegion;
  /** finish to data cleansing, outfile`s file format. */
  outFileFormat?: string;
  /** Whether check restriction of Spreadsheet file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The regional settings for workbook. */
  region?: string;
}

export default class DataDeduplicationRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    file: 'File',
    deduplicationRegion: 'DeduplicationRegion',
    outFileFormat: 'OutFileFormat',
    checkExcelRestriction: 'CheckExcelRestriction',
    region: 'Region',
  };
  declare file?: FileInfo;
  declare deduplicationRegion?: DeduplicationRegion;
  declare outFileFormat?: string;
  declare checkExcelRestriction?: boolean;
  declare region?: string;

  constructor(init: DataDeduplicationRequestInit = {}) {
    super();
    this.file = init.file;
    this.deduplicationRegion = init.deduplicationRegion;
    this.outFileFormat = init.outFileFormat;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.region = init.region;
  }
}
