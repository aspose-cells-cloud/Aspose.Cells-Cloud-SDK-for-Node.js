// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type ScopeOptions from './scope_options.js';

/**
 * WordCaseOptions
 *
 * I'm here to assist you. Please provide the features you would like me to summarize for the class.
 */
export interface WordCaseOptionsInit {
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  wordCaseType?: string;
  scopeOptions?: ScopeOptions;
}

export default class WordCaseOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    wordCaseType: 'WordCaseType',
    scopeOptions: 'ScopeOptions',
  };
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare wordCaseType?: string;
  declare scopeOptions?: ScopeOptions;

  constructor(init: WordCaseOptionsInit = {}) {
    super();
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.wordCaseType = init.wordCaseType;
    this.scopeOptions = init.scopeOptions;
  }
}
