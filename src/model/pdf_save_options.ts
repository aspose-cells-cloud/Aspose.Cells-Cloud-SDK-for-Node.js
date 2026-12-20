// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';
import type PdfSecurityOptions from './pdf_security_options.js';
import type RenderingWatermark from './rendering_watermark.js';

/**
 * PdfSaveOptions
 *
 * Represents options of saving pdf file.
 */
export interface PdfSaveOptionsInit extends SaveOptionsInit {
  displayDocTitle?: boolean;
  exportDocumentStructure?: boolean;
  emfRenderSetting?: string;
  customPropertiesExport?: string;
  optimizationType?: string;
  producer?: string;
  pdfCompression?: string;
  fontEncoding?: string;
  watermark?: RenderingWatermark;
  calculateFormula?: boolean;
  checkFontCompatibility?: boolean;
  compliance?: string;
  defaultFont?: string;
  onePagePerSheet?: boolean;
  printingPageType?: string;
  securityOptions?: PdfSecurityOptions;
  desiredPPI?: number;
  jpegQuality?: number;
  imageType?: string;
}

export default class PdfSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    displayDocTitle: 'DisplayDocTitle',
    exportDocumentStructure: 'ExportDocumentStructure',
    emfRenderSetting: 'EmfRenderSetting',
    customPropertiesExport: 'CustomPropertiesExport',
    optimizationType: 'OptimizationType',
    producer: 'Producer',
    pdfCompression: 'PdfCompression',
    fontEncoding: 'FontEncoding',
    watermark: 'Watermark',
    calculateFormula: 'CalculateFormula',
    checkFontCompatibility: 'CheckFontCompatibility',
    compliance: 'Compliance',
    defaultFont: 'DefaultFont',
    onePagePerSheet: 'OnePagePerSheet',
    printingPageType: 'PrintingPageType',
    securityOptions: 'SecurityOptions',
    desiredPPI: 'desiredPPI',
    jpegQuality: 'jpegQuality',
    imageType: 'ImageType',
  };
  declare displayDocTitle?: boolean;
  declare exportDocumentStructure?: boolean;
  declare emfRenderSetting?: string;
  declare customPropertiesExport?: string;
  declare optimizationType?: string;
  declare producer?: string;
  declare pdfCompression?: string;
  declare fontEncoding?: string;
  declare watermark?: RenderingWatermark;
  declare calculateFormula?: boolean;
  declare checkFontCompatibility?: boolean;
  declare compliance?: string;
  declare defaultFont?: string;
  declare onePagePerSheet?: boolean;
  declare printingPageType?: string;
  declare securityOptions?: PdfSecurityOptions;
  declare desiredPPI?: number;
  declare jpegQuality?: number;
  declare imageType?: string;

  constructor(init: PdfSaveOptionsInit = {}) {
    super(init);
    this.displayDocTitle = init.displayDocTitle;
    this.exportDocumentStructure = init.exportDocumentStructure;
    this.emfRenderSetting = init.emfRenderSetting;
    this.customPropertiesExport = init.customPropertiesExport;
    this.optimizationType = init.optimizationType;
    this.producer = init.producer;
    this.pdfCompression = init.pdfCompression;
    this.fontEncoding = init.fontEncoding;
    this.watermark = init.watermark;
    this.calculateFormula = init.calculateFormula;
    this.checkFontCompatibility = init.checkFontCompatibility;
    this.compliance = init.compliance;
    this.defaultFont = init.defaultFont;
    this.onePagePerSheet = init.onePagePerSheet;
    this.printingPageType = init.printingPageType;
    this.securityOptions = init.securityOptions;
    this.desiredPPI = init.desiredPPI;
    this.jpegQuality = init.jpegQuality;
    this.imageType = init.imageType;
  }
}
