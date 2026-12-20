// Generated from aspose.cells.cloud.specification.json - do not edit.
import HtmlSaveOptions, { HtmlSaveOptionsInit } from './html_save_options.js';

/**
 * EbookSaveOptions
 *
 * Represents options of saving an ebook file (e.g. EPUB, MOBI). Inherits HTML export options to generate the ebook content.
 */
export interface EbookSaveOptionsInit extends HtmlSaveOptionsInit {
  saveFormat?: string;
  cachedFileFolder?: string;
  clearData?: boolean;
  createDirectory?: boolean;
  enableHTTPCompression?: boolean;
  refreshChartCache?: boolean;
  sortNames?: boolean;
  validateMergedAreas?: boolean;
  mergeAreas?: boolean;
  sortExternalNames?: boolean;
  checkExcelRestriction?: boolean;
  updateSmartArt?: boolean;
  encryptDocumentProperties?: boolean;
}

export default class EbookSaveOptions extends HtmlSaveOptions {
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
    mergeAreas: 'MergeAreas',
    sortExternalNames: 'SortExternalNames',
    checkExcelRestriction: 'CheckExcelRestriction',
    updateSmartArt: 'UpdateSmartArt',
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
  declare mergeAreas?: boolean;
  declare sortExternalNames?: boolean;
  declare checkExcelRestriction?: boolean;
  declare updateSmartArt?: boolean;
  declare encryptDocumentProperties?: boolean;

  constructor(init: EbookSaveOptionsInit = {}) {
    super(init);
    this.saveFormat = init.saveFormat;
    this.cachedFileFolder = init.cachedFileFolder;
    this.clearData = init.clearData;
    this.createDirectory = init.createDirectory;
    this.enableHTTPCompression = init.enableHTTPCompression;
    this.refreshChartCache = init.refreshChartCache;
    this.sortNames = init.sortNames;
    this.validateMergedAreas = init.validateMergedAreas;
    this.mergeAreas = init.mergeAreas;
    this.sortExternalNames = init.sortExternalNames;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.updateSmartArt = init.updateSmartArt;
    this.encryptDocumentProperties = init.encryptDocumentProperties;
  }
}
