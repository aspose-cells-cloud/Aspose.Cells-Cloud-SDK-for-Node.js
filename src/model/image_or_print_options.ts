// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ImageOrPrintOptions
 *
 * Allows to specify options when rendering worksheet to images, printing worksheet or rendering chart to image.
 */
export interface ImageOrPrintOptionsInit {
  textCrossType?: string;
  gridlineType?: string;
  outputBlankPageWhenNothingToPrint?: boolean;
  checkWorkbookDefaultFont?: boolean;
  defaultFont?: string;
  isOptimized?: boolean;
  pageCount?: number;
  pageIndex?: number;
  isFontSubstitutionCharGranularity?: boolean;
  transparent?: boolean;
  onlyArea?: boolean;
  sVGFitToViewPort?: boolean;
  embededImageNameInSvg?: string;
  allColumnsInOnePagePerSheet?: boolean;
  printWithStatusDialog?: boolean;
  horizontalResolution?: number;
  verticalResolution?: number;
  defaultEditLanguage?: string;
  tiffColorDepth?: string;
  tiffCompression?: string;
  printingPage?: string;
  quality?: number;
  imageType?: string;
  onePagePerSheet?: boolean;
  tiffBinarizationMethod?: string;
}

export default class ImageOrPrintOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    textCrossType: 'TextCrossType',
    gridlineType: 'GridlineType',
    outputBlankPageWhenNothingToPrint: 'OutputBlankPageWhenNothingToPrint',
    checkWorkbookDefaultFont: 'CheckWorkbookDefaultFont',
    defaultFont: 'DefaultFont',
    isOptimized: 'IsOptimized',
    pageCount: 'PageCount',
    pageIndex: 'PageIndex',
    isFontSubstitutionCharGranularity: 'IsFontSubstitutionCharGranularity',
    transparent: 'Transparent',
    onlyArea: 'OnlyArea',
    sVGFitToViewPort: 'SVGFitToViewPort',
    embededImageNameInSvg: 'EmbededImageNameInSvg',
    allColumnsInOnePagePerSheet: 'AllColumnsInOnePagePerSheet',
    printWithStatusDialog: 'PrintWithStatusDialog',
    horizontalResolution: 'HorizontalResolution',
    verticalResolution: 'VerticalResolution',
    defaultEditLanguage: 'DefaultEditLanguage',
    tiffColorDepth: 'TiffColorDepth',
    tiffCompression: 'TiffCompression',
    printingPage: 'PrintingPage',
    quality: 'Quality',
    imageType: 'ImageType',
    onePagePerSheet: 'OnePagePerSheet',
    tiffBinarizationMethod: 'TiffBinarizationMethod',
  };
  declare textCrossType?: string;
  declare gridlineType?: string;
  declare outputBlankPageWhenNothingToPrint?: boolean;
  declare checkWorkbookDefaultFont?: boolean;
  declare defaultFont?: string;
  declare isOptimized?: boolean;
  declare pageCount?: number;
  declare pageIndex?: number;
  declare isFontSubstitutionCharGranularity?: boolean;
  declare transparent?: boolean;
  declare onlyArea?: boolean;
  declare sVGFitToViewPort?: boolean;
  declare embededImageNameInSvg?: string;
  declare allColumnsInOnePagePerSheet?: boolean;
  declare printWithStatusDialog?: boolean;
  declare horizontalResolution?: number;
  declare verticalResolution?: number;
  declare defaultEditLanguage?: string;
  declare tiffColorDepth?: string;
  declare tiffCompression?: string;
  declare printingPage?: string;
  declare quality?: number;
  declare imageType?: string;
  declare onePagePerSheet?: boolean;
  declare tiffBinarizationMethod?: string;

  constructor(init: ImageOrPrintOptionsInit = {}) {
    super();
    this.textCrossType = init.textCrossType;
    this.gridlineType = init.gridlineType;
    this.outputBlankPageWhenNothingToPrint = init.outputBlankPageWhenNothingToPrint;
    this.checkWorkbookDefaultFont = init.checkWorkbookDefaultFont;
    this.defaultFont = init.defaultFont;
    this.isOptimized = init.isOptimized;
    this.pageCount = init.pageCount;
    this.pageIndex = init.pageIndex;
    this.isFontSubstitutionCharGranularity = init.isFontSubstitutionCharGranularity;
    this.transparent = init.transparent;
    this.onlyArea = init.onlyArea;
    this.sVGFitToViewPort = init.sVGFitToViewPort;
    this.embededImageNameInSvg = init.embededImageNameInSvg;
    this.allColumnsInOnePagePerSheet = init.allColumnsInOnePagePerSheet;
    this.printWithStatusDialog = init.printWithStatusDialog;
    this.horizontalResolution = init.horizontalResolution;
    this.verticalResolution = init.verticalResolution;
    this.defaultEditLanguage = init.defaultEditLanguage;
    this.tiffColorDepth = init.tiffColorDepth;
    this.tiffCompression = init.tiffCompression;
    this.printingPage = init.printingPage;
    this.quality = init.quality;
    this.imageType = init.imageType;
    this.onePagePerSheet = init.onePagePerSheet;
    this.tiffBinarizationMethod = init.tiffBinarizationMethod;
  }
}
