// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type FileInfo from './file_info.js';

/**
 * AnalyzeExcelRequest
 *
 * Can you please provide the features that you would like me to summarize for the class?
 */
export interface AnalyzeExcelRequestInit {
  /** The class has a property called "Files" that is a list of FileInfo objects with a default value of an empty list. */
  files?: Array<FileInfo>;
  needThumbnail?: boolean;
  buildSuggestoinSheet?: boolean;
}

export default class AnalyzeExcelRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    files: 'Files',
    needThumbnail: 'NeedThumbnail',
    buildSuggestoinSheet: 'BuildSuggestoinSheet',
  };
  declare files?: Array<FileInfo>;
  declare needThumbnail?: boolean;
  declare buildSuggestoinSheet?: boolean;

  constructor(init: AnalyzeExcelRequestInit = {}) {
    super();
    this.files = init.files;
    this.needThumbnail = init.needThumbnail;
    this.buildSuggestoinSheet = init.buildSuggestoinSheet;
  }
}
