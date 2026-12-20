// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';

/**
 * SvgSaveOptions
 *
 * Represents the options of saving .svg file.
 */
export interface SvgSaveOptionsInit extends SaveOptionsInit {
  sheetIndex?: number;
  chartImageType?: string;
  embededImageNameInSvg?: string;
  horizontalResolution?: number;
  imageFormat?: string;
  isCellAutoFit?: boolean;
  onePagePerSheet?: boolean;
  onlyArea?: boolean;
  printingPage?: string;
  printWithStatusDialog?: boolean;
  quality?: number;
  tiffCompression?: string;
  verticalResolution?: number;
}

export default class SvgSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sheetIndex: 'SheetIndex',
    chartImageType: 'ChartImageType',
    embededImageNameInSvg: 'EmbededImageNameInSvg',
    horizontalResolution: 'HorizontalResolution',
    imageFormat: 'ImageFormat',
    isCellAutoFit: 'IsCellAutoFit',
    onePagePerSheet: 'OnePagePerSheet',
    onlyArea: 'OnlyArea',
    printingPage: 'PrintingPage',
    printWithStatusDialog: 'PrintWithStatusDialog',
    quality: 'Quality',
    tiffCompression: 'TiffCompression',
    verticalResolution: 'VerticalResolution',
  };
  declare sheetIndex?: number;
  declare chartImageType?: string;
  declare embededImageNameInSvg?: string;
  declare horizontalResolution?: number;
  declare imageFormat?: string;
  declare isCellAutoFit?: boolean;
  declare onePagePerSheet?: boolean;
  declare onlyArea?: boolean;
  declare printingPage?: string;
  declare printWithStatusDialog?: boolean;
  declare quality?: number;
  declare tiffCompression?: string;
  declare verticalResolution?: number;

  constructor(init: SvgSaveOptionsInit = {}) {
    super(init);
    this.sheetIndex = init.sheetIndex;
    this.chartImageType = init.chartImageType;
    this.embededImageNameInSvg = init.embededImageNameInSvg;
    this.horizontalResolution = init.horizontalResolution;
    this.imageFormat = init.imageFormat;
    this.isCellAutoFit = init.isCellAutoFit;
    this.onePagePerSheet = init.onePagePerSheet;
    this.onlyArea = init.onlyArea;
    this.printingPage = init.printingPage;
    this.printWithStatusDialog = init.printWithStatusDialog;
    this.quality = init.quality;
    this.tiffCompression = init.tiffCompression;
    this.verticalResolution = init.verticalResolution;
  }
}
