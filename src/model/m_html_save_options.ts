// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';
import type ImageOrPrintOptions from './image_or_print_options.js';

/**
 * MHtmlSaveOptions
 *
 * Represents options of saving .mhtml file.
 */
export interface MHtmlSaveOptionsInit extends SaveOptionsInit {
  exportPageHeaders?: boolean;
  exportPageFooters?: boolean;
  exportRowColumnHeadings?: boolean;
  showAllSheets?: boolean;
  imageOptions?: ImageOrPrintOptions;
  saveAsSingleFile?: boolean;
  exportHiddenWorksheet?: boolean;
  exportGridLines?: boolean;
  presentationPreference?: boolean;
  cellCssPrefix?: string;
  tableCssId?: string;
  isFullPathLink?: boolean;
  exportWorksheetCSSSeparately?: boolean;
  exportSimilarBorderStyle?: boolean;
  mergeEmptyTdForcely?: boolean;
  exportCellCoordinate?: boolean;
  exportExtraHeadings?: boolean;
  exportHeadings?: boolean;
  exportFormula?: boolean;
  addTooltipText?: boolean;
  exportBogusRowData?: boolean;
  excludeUnusedStyles?: boolean;
  exportDocumentProperties?: boolean;
  exportWorksheetProperties?: boolean;
  exportWorkbookProperties?: boolean;
  exportFrameScriptsAndProperties?: boolean;
  attachedFilesDirectory?: string;
  attachedFilesUrlPrefix?: string;
  encoding?: string;
  exportActiveWorksheetOnly?: boolean;
  exportChartImageFormat?: string;
  exportImagesAsBase64?: boolean;
  hiddenColDisplayType?: string;
  hiddenRowDisplayType?: string;
  htmlCrossStringType?: string;
  isExpImageToTempDir?: boolean;
  pageTitle?: string;
  parseHtmlTagInCell?: boolean;
  cellNameAttribute?: string;
}

export default class MHtmlSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exportPageHeaders: 'ExportPageHeaders',
    exportPageFooters: 'ExportPageFooters',
    exportRowColumnHeadings: 'ExportRowColumnHeadings',
    showAllSheets: 'ShowAllSheets',
    imageOptions: 'ImageOptions',
    saveAsSingleFile: 'SaveAsSingleFile',
    exportHiddenWorksheet: 'ExportHiddenWorksheet',
    exportGridLines: 'ExportGridLines',
    presentationPreference: 'PresentationPreference',
    cellCssPrefix: 'CellCssPrefix',
    tableCssId: 'TableCssId',
    isFullPathLink: 'IsFullPathLink',
    exportWorksheetCSSSeparately: 'ExportWorksheetCSSSeparately',
    exportSimilarBorderStyle: 'ExportSimilarBorderStyle',
    mergeEmptyTdForcely: 'MergeEmptyTdForcely',
    exportCellCoordinate: 'ExportCellCoordinate',
    exportExtraHeadings: 'ExportExtraHeadings',
    exportHeadings: 'ExportHeadings',
    exportFormula: 'ExportFormula',
    addTooltipText: 'AddTooltipText',
    exportBogusRowData: 'ExportBogusRowData',
    excludeUnusedStyles: 'ExcludeUnusedStyles',
    exportDocumentProperties: 'ExportDocumentProperties',
    exportWorksheetProperties: 'ExportWorksheetProperties',
    exportWorkbookProperties: 'ExportWorkbookProperties',
    exportFrameScriptsAndProperties: 'ExportFrameScriptsAndProperties',
    attachedFilesDirectory: 'AttachedFilesDirectory',
    attachedFilesUrlPrefix: 'AttachedFilesUrlPrefix',
    encoding: 'Encoding',
    exportActiveWorksheetOnly: 'ExportActiveWorksheetOnly',
    exportChartImageFormat: 'ExportChartImageFormat',
    exportImagesAsBase64: 'ExportImagesAsBase64',
    hiddenColDisplayType: 'HiddenColDisplayType',
    hiddenRowDisplayType: 'HiddenRowDisplayType',
    htmlCrossStringType: 'HtmlCrossStringType',
    isExpImageToTempDir: 'IsExpImageToTempDir',
    pageTitle: 'PageTitle',
    parseHtmlTagInCell: 'ParseHtmlTagInCell',
    cellNameAttribute: 'CellNameAttribute',
  };
  declare exportPageHeaders?: boolean;
  declare exportPageFooters?: boolean;
  declare exportRowColumnHeadings?: boolean;
  declare showAllSheets?: boolean;
  declare imageOptions?: ImageOrPrintOptions;
  declare saveAsSingleFile?: boolean;
  declare exportHiddenWorksheet?: boolean;
  declare exportGridLines?: boolean;
  declare presentationPreference?: boolean;
  declare cellCssPrefix?: string;
  declare tableCssId?: string;
  declare isFullPathLink?: boolean;
  declare exportWorksheetCSSSeparately?: boolean;
  declare exportSimilarBorderStyle?: boolean;
  declare mergeEmptyTdForcely?: boolean;
  declare exportCellCoordinate?: boolean;
  declare exportExtraHeadings?: boolean;
  declare exportHeadings?: boolean;
  declare exportFormula?: boolean;
  declare addTooltipText?: boolean;
  declare exportBogusRowData?: boolean;
  declare excludeUnusedStyles?: boolean;
  declare exportDocumentProperties?: boolean;
  declare exportWorksheetProperties?: boolean;
  declare exportWorkbookProperties?: boolean;
  declare exportFrameScriptsAndProperties?: boolean;
  declare attachedFilesDirectory?: string;
  declare attachedFilesUrlPrefix?: string;
  declare encoding?: string;
  declare exportActiveWorksheetOnly?: boolean;
  declare exportChartImageFormat?: string;
  declare exportImagesAsBase64?: boolean;
  declare hiddenColDisplayType?: string;
  declare hiddenRowDisplayType?: string;
  declare htmlCrossStringType?: string;
  declare isExpImageToTempDir?: boolean;
  declare pageTitle?: string;
  declare parseHtmlTagInCell?: boolean;
  declare cellNameAttribute?: string;

  constructor(init: MHtmlSaveOptionsInit = {}) {
    super(init);
    this.exportPageHeaders = init.exportPageHeaders;
    this.exportPageFooters = init.exportPageFooters;
    this.exportRowColumnHeadings = init.exportRowColumnHeadings;
    this.showAllSheets = init.showAllSheets;
    this.imageOptions = init.imageOptions;
    this.saveAsSingleFile = init.saveAsSingleFile;
    this.exportHiddenWorksheet = init.exportHiddenWorksheet;
    this.exportGridLines = init.exportGridLines;
    this.presentationPreference = init.presentationPreference;
    this.cellCssPrefix = init.cellCssPrefix;
    this.tableCssId = init.tableCssId;
    this.isFullPathLink = init.isFullPathLink;
    this.exportWorksheetCSSSeparately = init.exportWorksheetCSSSeparately;
    this.exportSimilarBorderStyle = init.exportSimilarBorderStyle;
    this.mergeEmptyTdForcely = init.mergeEmptyTdForcely;
    this.exportCellCoordinate = init.exportCellCoordinate;
    this.exportExtraHeadings = init.exportExtraHeadings;
    this.exportHeadings = init.exportHeadings;
    this.exportFormula = init.exportFormula;
    this.addTooltipText = init.addTooltipText;
    this.exportBogusRowData = init.exportBogusRowData;
    this.excludeUnusedStyles = init.excludeUnusedStyles;
    this.exportDocumentProperties = init.exportDocumentProperties;
    this.exportWorksheetProperties = init.exportWorksheetProperties;
    this.exportWorkbookProperties = init.exportWorkbookProperties;
    this.exportFrameScriptsAndProperties = init.exportFrameScriptsAndProperties;
    this.attachedFilesDirectory = init.attachedFilesDirectory;
    this.attachedFilesUrlPrefix = init.attachedFilesUrlPrefix;
    this.encoding = init.encoding;
    this.exportActiveWorksheetOnly = init.exportActiveWorksheetOnly;
    this.exportChartImageFormat = init.exportChartImageFormat;
    this.exportImagesAsBase64 = init.exportImagesAsBase64;
    this.hiddenColDisplayType = init.hiddenColDisplayType;
    this.hiddenRowDisplayType = init.hiddenRowDisplayType;
    this.htmlCrossStringType = init.htmlCrossStringType;
    this.isExpImageToTempDir = init.isExpImageToTempDir;
    this.pageTitle = init.pageTitle;
    this.parseHtmlTagInCell = init.parseHtmlTagInCell;
    this.cellNameAttribute = init.cellNameAttribute;
  }
}
