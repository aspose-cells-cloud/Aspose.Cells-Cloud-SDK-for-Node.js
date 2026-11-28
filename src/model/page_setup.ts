// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type PageSection from './page_section.js';

/**
 * PageSetup
 *
 * excel print page setting
 */
export interface PageSetupInit {
  /** Represents if elements of the document will be printed in black and white. */
  blackAndWhite?: boolean;
  /** Represents the size of the bottom margin, in unit of centimeters. */
  bottomMargin?: number;
  /** Represent if the sheet is printed centered horizontally. */
  centerHorizontally?: boolean;
  /** Represent if the sheet is printed centered vertically. */
  centerVertically?: boolean;
  /** Represents the first page number that will be used when this sheet is printed. */
  firstPageNumber?: number;
  /** Represents the number of pages tall the worksheet will be scaled to when it's printed. The default value is 1. */
  fitToPagesTall?: number;
  /** Represents the number of pages wide the worksheet will be scaled to when it's printed. The default value is 1. */
  fitToPagesWide?: number;
  /** Represents the distance from the bottom of the page to the footer, in unit of centimeters. */
  footerMargin?: number;
  /** Represents the distance from the top of the page to the header, in unit of centimeters. */
  headerMargin?: number;
  /** Indicates whether the first the page number is automatically assigned. */
  isAutoFirstPageNumber?: boolean;
  /** Indicates whether header and footer margins are aligned with the page margins. If this property is true, the left header and footer will be aligned with the left margin, and the right header and footer will be aligned with the right margin. This option is enabled by default. */
  isHFAlignMargins?: boolean;
  /** True means that the header/footer of the first page is different with other pages. */
  isHFDiffFirst?: boolean;
  /** True means that the header/footer of the odd pages is different with odd pages. */
  isHFDiffOddEven?: boolean;
  /** Indicates whether header and footer are scaled with document scaling. Only applies for Excel 2007. */
  isHFScaleWithDoc?: boolean;
  /** If this property is False, the FitToPagesWide and FitToPagesTall properties control how the worksheet is scaled. */
  isPercentScale?: boolean;
  /** Represents the size of the left margin, in unit of centimeters. */
  leftMargin?: number;
  /** Represents the order that Microsoft Excel uses to number pages when printing a large worksheet. */
  order?: string;
  /** Represents page print orientation. */
  orientation?: string;
  /** Represents the size of the paper. */
  paperSize?: string;
  /** Represents the range to be printed. */
  printArea?: string;
  /** Represents the way comments are printed with the sheet. */
  printComments?: string;
  /** Get and sets number of copies to print. */
  printCopies?: number;
  /** Represents if the sheet will be printed without graphics. */
  printDraft?: boolean;
  /** Specifies the type of print error displayed. */
  printErrors?: string;
  /** Represents if cell gridlines are printed on the page. */
  printGridlines?: boolean;
  /** Represents if row and column headings are printed with this page. */
  printHeadings?: boolean;
  /** Represents the print quality. */
  printQuality?: number;
  /** Represents the columns that contain the cells to be repeated on the left side of each page. */
  printTitleColumns?: string;
  /** Represents the rows that contain the cells to be repeated at the top of each page. */
  printTitleRows?: string;
  /** Represents the size of the right margin, in unit of centimeters. */
  rightMargin?: number;
  /** Represents the size of the top margin, in unit of centimeters. */
  topMargin?: number;
  /** Represents the scaling factor in percent. It should be between 10 and 400. */
  zoom?: number;
  /** Represents the page header. */
  header?: Array<PageSection>;
  /** Represents the page footor. */
  footer?: Array<PageSection>;
}

export default class PageSetup extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    blackAndWhite: 'BlackAndWhite',
    bottomMargin: 'BottomMargin',
    centerHorizontally: 'CenterHorizontally',
    centerVertically: 'CenterVertically',
    firstPageNumber: 'FirstPageNumber',
    fitToPagesTall: 'FitToPagesTall',
    fitToPagesWide: 'FitToPagesWide',
    footerMargin: 'FooterMargin',
    headerMargin: 'HeaderMargin',
    isAutoFirstPageNumber: 'IsAutoFirstPageNumber',
    isHFAlignMargins: 'IsHFAlignMargins',
    isHFDiffFirst: 'IsHFDiffFirst',
    isHFDiffOddEven: 'IsHFDiffOddEven',
    isHFScaleWithDoc: 'IsHFScaleWithDoc',
    isPercentScale: 'IsPercentScale',
    leftMargin: 'LeftMargin',
    order: 'Order',
    orientation: 'Orientation',
    paperSize: 'PaperSize',
    printArea: 'PrintArea',
    printComments: 'PrintComments',
    printCopies: 'PrintCopies',
    printDraft: 'PrintDraft',
    printErrors: 'PrintErrors',
    printGridlines: 'PrintGridlines',
    printHeadings: 'PrintHeadings',
    printQuality: 'PrintQuality',
    printTitleColumns: 'PrintTitleColumns',
    printTitleRows: 'PrintTitleRows',
    rightMargin: 'RightMargin',
    topMargin: 'TopMargin',
    zoom: 'Zoom',
    header: 'Header',
    footer: 'Footer',
  };
  declare blackAndWhite?: boolean;
  declare bottomMargin?: number;
  declare centerHorizontally?: boolean;
  declare centerVertically?: boolean;
  declare firstPageNumber?: number;
  declare fitToPagesTall?: number;
  declare fitToPagesWide?: number;
  declare footerMargin?: number;
  declare headerMargin?: number;
  declare isAutoFirstPageNumber?: boolean;
  declare isHFAlignMargins?: boolean;
  declare isHFDiffFirst?: boolean;
  declare isHFDiffOddEven?: boolean;
  declare isHFScaleWithDoc?: boolean;
  declare isPercentScale?: boolean;
  declare leftMargin?: number;
  declare order?: string;
  declare orientation?: string;
  declare paperSize?: string;
  declare printArea?: string;
  declare printComments?: string;
  declare printCopies?: number;
  declare printDraft?: boolean;
  declare printErrors?: string;
  declare printGridlines?: boolean;
  declare printHeadings?: boolean;
  declare printQuality?: number;
  declare printTitleColumns?: string;
  declare printTitleRows?: string;
  declare rightMargin?: number;
  declare topMargin?: number;
  declare zoom?: number;
  declare header?: Array<PageSection>;
  declare footer?: Array<PageSection>;

  constructor(init: PageSetupInit = {}) {
    super();
    this.blackAndWhite = init.blackAndWhite;
    this.bottomMargin = init.bottomMargin;
    this.centerHorizontally = init.centerHorizontally;
    this.centerVertically = init.centerVertically;
    this.firstPageNumber = init.firstPageNumber;
    this.fitToPagesTall = init.fitToPagesTall;
    this.fitToPagesWide = init.fitToPagesWide;
    this.footerMargin = init.footerMargin;
    this.headerMargin = init.headerMargin;
    this.isAutoFirstPageNumber = init.isAutoFirstPageNumber;
    this.isHFAlignMargins = init.isHFAlignMargins;
    this.isHFDiffFirst = init.isHFDiffFirst;
    this.isHFDiffOddEven = init.isHFDiffOddEven;
    this.isHFScaleWithDoc = init.isHFScaleWithDoc;
    this.isPercentScale = init.isPercentScale;
    this.leftMargin = init.leftMargin;
    this.order = init.order;
    this.orientation = init.orientation;
    this.paperSize = init.paperSize;
    this.printArea = init.printArea;
    this.printComments = init.printComments;
    this.printCopies = init.printCopies;
    this.printDraft = init.printDraft;
    this.printErrors = init.printErrors;
    this.printGridlines = init.printGridlines;
    this.printHeadings = init.printHeadings;
    this.printQuality = init.printQuality;
    this.printTitleColumns = init.printTitleColumns;
    this.printTitleRows = init.printTitleRows;
    this.rightMargin = init.rightMargin;
    this.topMargin = init.topMargin;
    this.zoom = init.zoom;
    this.header = init.header;
    this.footer = init.footer;
  }
}
