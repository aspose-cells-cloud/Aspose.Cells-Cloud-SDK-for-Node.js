// Generated from aspose.cells.cloud.specification.json - do not edit.
import PaginatedSaveOptions, { PaginatedSaveOptionsInit } from './paginated_save_options.js';

/**
 * PptxSaveOptions
 *
 * Represents the options of saving pptx file.
 */
export interface PptxSaveOptionsInit extends PaginatedSaveOptionsInit {
  ignoreHiddenRows?: boolean;
  adjustFontSizeForRowType?: string;
  exportViewType?: string;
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

export default class PptxSaveOptions extends PaginatedSaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    ignoreHiddenRows: 'IgnoreHiddenRows',
    adjustFontSizeForRowType: 'AdjustFontSizeForRowType',
    exportViewType: 'ExportViewType',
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
  declare ignoreHiddenRows?: boolean;
  declare adjustFontSizeForRowType?: string;
  declare exportViewType?: string;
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

  constructor(init: PptxSaveOptionsInit = {}) {
    super(init);
    this.ignoreHiddenRows = init.ignoreHiddenRows;
    this.adjustFontSizeForRowType = init.adjustFontSizeForRowType;
    this.exportViewType = init.exportViewType;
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
