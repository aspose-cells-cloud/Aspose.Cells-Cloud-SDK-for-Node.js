// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type FileInfo from './file_info.js';
import type Range from './range.js';

/**
 * DeleteIncompleteRowsRequest
 *
 * I'm here to help! Could you please provide the features you would like me to summarize?
 */
export interface DeleteIncompleteRowsRequestInit {
  /** Spreadsheet files that require data fulling. */
  file?: FileInfo;
  /** finish to data cleansing, outfile`s file format. */
  outFileFormat?: string;
  /** Whether check restriction of Spreadsheet file when user modify cells related objects. */
  checkExcelRestriction?: boolean;
  /** The regional settings for workbook. */
  region?: string;
  /** A property named "Ranges" of type IList of Range, with a default value of an empty List of Range. */
  ranges?: Array<Range>;
}

export default class DeleteIncompleteRowsRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    file: 'File',
    outFileFormat: 'OutFileFormat',
    checkExcelRestriction: 'CheckExcelRestriction',
    region: 'Region',
    ranges: 'Ranges',
  };
  declare file?: FileInfo;
  declare outFileFormat?: string;
  declare checkExcelRestriction?: boolean;
  declare region?: string;
  declare ranges?: Array<Range>;

  constructor(init: DeleteIncompleteRowsRequestInit = {}) {
    super();
    this.file = init.file;
    this.outFileFormat = init.outFileFormat;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.region = init.region;
    this.ranges = init.ranges;
  }
}
