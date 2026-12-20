// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * PaginatedSaveOptions
 *
 * Represents the options for pagination.
 */
export interface PaginatedSaveOptionsInit extends SaveOptionsInit {
  defaultFont?: string;
  checkWorkbookDefaultFont?: boolean;
  checkFontCompatibility?: boolean;
  isFontSubstitutionCharGranularity?: boolean;
  onePagePerSheet?: boolean;
  allColumnsInOnePagePerSheet?: boolean;
  ignoreError?: boolean;
  outputBlankPageWhenNothingToPrint?: boolean;
  pageIndex?: number;
  pageCount?: number;
  printingPageType?: string;
  gridlineType?: string;
  textCrossType?: string;
  defaultEditLanguage?: string;
  emfRenderSetting?: string;
  mergeAreas?: boolean;
  sortExternalNames?: boolean;
  updateSmartArt?: boolean;
}

export default class PaginatedSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    defaultFont: 'DefaultFont',
    checkWorkbookDefaultFont: 'CheckWorkbookDefaultFont',
    checkFontCompatibility: 'CheckFontCompatibility',
    isFontSubstitutionCharGranularity: 'IsFontSubstitutionCharGranularity',
    onePagePerSheet: 'OnePagePerSheet',
    allColumnsInOnePagePerSheet: 'AllColumnsInOnePagePerSheet',
    ignoreError: 'IgnoreError',
    outputBlankPageWhenNothingToPrint: 'OutputBlankPageWhenNothingToPrint',
    pageIndex: 'PageIndex',
    pageCount: 'PageCount',
    printingPageType: 'PrintingPageType',
    gridlineType: 'GridlineType',
    textCrossType: 'TextCrossType',
    defaultEditLanguage: 'DefaultEditLanguage',
    emfRenderSetting: 'EmfRenderSetting',
    mergeAreas: 'MergeAreas',
    sortExternalNames: 'SortExternalNames',
    updateSmartArt: 'UpdateSmartArt',
  };
  declare defaultFont?: string;
  declare checkWorkbookDefaultFont?: boolean;
  declare checkFontCompatibility?: boolean;
  declare isFontSubstitutionCharGranularity?: boolean;
  declare onePagePerSheet?: boolean;
  declare allColumnsInOnePagePerSheet?: boolean;
  declare ignoreError?: boolean;
  declare outputBlankPageWhenNothingToPrint?: boolean;
  declare pageIndex?: number;
  declare pageCount?: number;
  declare printingPageType?: string;
  declare gridlineType?: string;
  declare textCrossType?: string;
  declare defaultEditLanguage?: string;
  declare emfRenderSetting?: string;
  declare mergeAreas?: boolean;
  declare sortExternalNames?: boolean;
  declare updateSmartArt?: boolean;

  constructor(init: PaginatedSaveOptionsInit = {}) {
    super(init);
    this.defaultFont = init.defaultFont;
    this.checkWorkbookDefaultFont = init.checkWorkbookDefaultFont;
    this.checkFontCompatibility = init.checkFontCompatibility;
    this.isFontSubstitutionCharGranularity = init.isFontSubstitutionCharGranularity;
    this.onePagePerSheet = init.onePagePerSheet;
    this.allColumnsInOnePagePerSheet = init.allColumnsInOnePagePerSheet;
    this.ignoreError = init.ignoreError;
    this.outputBlankPageWhenNothingToPrint = init.outputBlankPageWhenNothingToPrint;
    this.pageIndex = init.pageIndex;
    this.pageCount = init.pageCount;
    this.printingPageType = init.printingPageType;
    this.gridlineType = init.gridlineType;
    this.textCrossType = init.textCrossType;
    this.defaultEditLanguage = init.defaultEditLanguage;
    this.emfRenderSetting = init.emfRenderSetting;
    this.mergeAreas = init.mergeAreas;
    this.sortExternalNames = init.sortExternalNames;
    this.updateSmartArt = init.updateSmartArt;
  }
}
