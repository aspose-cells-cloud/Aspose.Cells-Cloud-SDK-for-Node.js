// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';

/**
 * SpecifyWordsCountOptions
 */
export interface SpecifyWordsCountOptionsInit {
  dataSource?: DataSource;
  fileInfo?: FileInfo;
  searchWord?: string;
}

export default class SpecifyWordsCountOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    searchWord: 'SearchWord',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare searchWord?: string;

  constructor(init: SpecifyWordsCountOptionsInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.searchWord = init.searchWord;
  }
}
