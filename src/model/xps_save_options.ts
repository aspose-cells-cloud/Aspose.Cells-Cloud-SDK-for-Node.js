// Generated from aspose.cells.cloud.specification.json - do not edit.
import PaginatedSaveOptions, { PaginatedSaveOptionsInit } from './paginated_save_options.js';

/**
 * XpsSaveOptions
 *
 * Represents the options of saving .xps file.
 */
export interface XpsSaveOptionsInit extends PaginatedSaveOptionsInit {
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

export default class XpsSaveOptions extends PaginatedSaveOptions {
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

  constructor(init: XpsSaveOptionsInit = {}) {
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
