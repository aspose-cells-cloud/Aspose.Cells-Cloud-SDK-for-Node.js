// Generated from aspose.cells.cloud.specification.json - do not edit.
import PaginatedSaveOptions, { PaginatedSaveOptionsInit } from './paginated_save_options.js';

/**
 * DocxSaveOptions
 *
 * Represents options of saving .docx file.
 */
export interface DocxSaveOptionsInit extends PaginatedSaveOptionsInit {
  saveFormat?: string;
  cachedFileFolder?: string;
  clearData?: boolean;
  createDirectory?: boolean;
  enableHTTPCompression?: boolean;
  refreshChartCache?: boolean;
  sortNames?: boolean;
  validateMergedAreas?: boolean;
  checkExcelRestriction?: boolean;
  encryptDocumentProperties?: boolean;
}

export default class DocxSaveOptions extends PaginatedSaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    saveFormat: 'SaveFormat',
    cachedFileFolder: 'CachedFileFolder',
    clearData: 'ClearData',
    createDirectory: 'CreateDirectory',
    enableHTTPCompression: 'EnableHTTPCompression',
    refreshChartCache: 'RefreshChartCache',
    sortNames: 'SortNames',
    validateMergedAreas: 'ValidateMergedAreas',
    checkExcelRestriction: 'CheckExcelRestriction',
    encryptDocumentProperties: 'EncryptDocumentProperties',
  };
  declare saveFormat?: string;
  declare cachedFileFolder?: string;
  declare clearData?: boolean;
  declare createDirectory?: boolean;
  declare enableHTTPCompression?: boolean;
  declare refreshChartCache?: boolean;
  declare sortNames?: boolean;
  declare validateMergedAreas?: boolean;
  declare checkExcelRestriction?: boolean;
  declare encryptDocumentProperties?: boolean;

  constructor(init: DocxSaveOptionsInit = {}) {
    super(init);
    this.saveFormat = init.saveFormat;
    this.cachedFileFolder = init.cachedFileFolder;
    this.clearData = init.clearData;
    this.createDirectory = init.createDirectory;
    this.enableHTTPCompression = init.enableHTTPCompression;
    this.refreshChartCache = init.refreshChartCache;
    this.sortNames = init.sortNames;
    this.validateMergedAreas = init.validateMergedAreas;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.encryptDocumentProperties = init.encryptDocumentProperties;
  }
}
