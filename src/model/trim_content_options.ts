// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type ScopeOptions from './scope_options.js';

/**
 * TrimContentOptions
 */
export interface TrimContentOptionsInit {
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  /** Trim Content */
  trimContent?: string;
  /** If the trim leading value is true, the trim content before and after cell values will be deleted. */
  trimLeading?: boolean;
  /** If the trim trailing value is true, the trim content before and after cell values will be deleted. */
  trimTrailing?: boolean;
  /** When the trim space between word to 1 parameter is true, it enables the removal of extra spaces between words within a cell, ensuring that only a single space is maintained between words. */
  trimSpaceBetweenWordTo1?: boolean;
  trimNonBreakingSpaces?: boolean;
  /** When this parameter is enabled (set to True), it deletes extra line breaks within the selected range, ensuring that only necessary line breaks are retained. */
  removeExtraLineBreaks?: boolean;
  /** When this parameter is enabled (set to True), it removes all line breaks within the selected range, resulting in a continuous block of text without any line breaks. */
  removeAllLineBreaks?: boolean;
  /** Specifies the range of cells within the worksheet where the spreadsheet operations will be performed. This parameter allows users to define the exact area to be processed, ensuring that operations are applied only to the designated cells. */
  scopeOptions?: ScopeOptions;
}

export default class TrimContentOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    trimContent: 'TrimContent',
    trimLeading: 'TrimLeading',
    trimTrailing: 'TrimTrailing',
    trimSpaceBetweenWordTo1: 'TrimSpaceBetweenWordTo1',
    trimNonBreakingSpaces: 'TrimNonBreakingSpaces',
    removeExtraLineBreaks: 'RemoveExtraLineBreaks',
    removeAllLineBreaks: 'RemoveAllLineBreaks',
    scopeOptions: 'ScopeOptions',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare trimContent?: string;
  declare trimLeading?: boolean;
  declare trimTrailing?: boolean;
  declare trimSpaceBetweenWordTo1?: boolean;
  declare trimNonBreakingSpaces?: boolean;
  declare removeExtraLineBreaks?: boolean;
  declare removeAllLineBreaks?: boolean;
  declare scopeOptions?: ScopeOptions;

  constructor(init: TrimContentOptionsInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.trimContent = init.trimContent;
    this.trimLeading = init.trimLeading;
    this.trimTrailing = init.trimTrailing;
    this.trimSpaceBetweenWordTo1 = init.trimSpaceBetweenWordTo1;
    this.trimNonBreakingSpaces = init.trimNonBreakingSpaces;
    this.removeExtraLineBreaks = init.removeExtraLineBreaks;
    this.removeAllLineBreaks = init.removeAllLineBreaks;
    this.scopeOptions = init.scopeOptions;
  }
}
