// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type Link from './link.js';
import type LinkElement from './link_element.js';

/**
 * Worksheet
 *
 * Encapsulates the object that represents a single worksheet.
 */
export interface WorksheetInit {
  /** Property Summary: Contains a list of links represented by the class link. */
  links?: Array<Link>;
  /** Indicates if the specified worksheet is displayed from right to left instead of from left to right. Default is false. */
  displayRightToLeft?: boolean;
  /** True if zero values are displayed. */
  displayZeros?: boolean;
  /** Represents first visible column index. */
  firstVisibleColumn?: number;
  /** Represents first visible row index. */
  firstVisibleRow?: number;
  /** Gets or sets the name of the worksheet. */
  name?: string;
  /** Gets the index of sheet in the worksheet collection. */
  index?: number;
  /** Gets or sets a value indicating whether the gridlines are visible.Default is true. */
  isGridlinesVisible?: boolean;
  /** Indicates whether to show outline. */
  isOutlineShown?: boolean;
  /** Indicates whether the specified worksheet is shown in normal view or page break preview. */
  isPageBreakPreview?: boolean;
  /** Represents if the worksheet is visible. */
  isVisible?: boolean;
  /** Indicates if the worksheet is protected. */
  isProtected?: boolean;
  /** Gets or sets a value indicating whether the worksheet will display row and column headers. Default is true. */
  isRowColumnHeadersVisible?: boolean;
  /** Indicates whether the ruler is visible. This property is only applied for page break preview. */
  isRulerVisible?: boolean;
  /** Indicates whether this worksheet is selected when the workbook is opened. */
  isSelected?: boolean;
  /** Represents worksheet tab color. */
  tabColor?: Color;
  /** Indicates whether the Transition Formula Entry (Lotus compatibility) option is enabled. */
  transitionEntry?: boolean;
  /** Indicates whether the Transition Formula Evaluation (Lotus compatibility) option is enabled. */
  transitionEvaluation?: boolean;
  /** Represents worksheet type. */
  type?: string;
  /** Gets and sets the view type. */
  viewType?: string;
  /** Indicates the visible state for this sheet. */
  visibilityType?: string;
  /** Represents the scaling factor in percentage. It should be between 10 and 400. */
  zoom?: number;
  /** Gets the collection. */
  cells?: LinkElement;
  /** Gets a collection */
  charts?: LinkElement;
  autoShapes?: LinkElement;
  /** Represents a collection of in a worksheet. */
  oleObjects?: LinkElement;
  /** Gets the collection. */
  comments?: LinkElement;
  /** Gets a collection. */
  pictures?: LinkElement;
  mergedCells?: LinkElement;
  /** Gets the data validation setting collection in the worksheet. */
  validations?: LinkElement;
  /** Gets the ConditionalFormattings in the worksheet. */
  conditionalFormattings?: LinkElement;
  /** Gets the collection. */
  hyperlinks?: LinkElement;
}

export default class Worksheet extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    links: 'Links',
    displayRightToLeft: 'DisplayRightToLeft',
    displayZeros: 'DisplayZeros',
    firstVisibleColumn: 'FirstVisibleColumn',
    firstVisibleRow: 'FirstVisibleRow',
    name: 'Name',
    index: 'Index',
    isGridlinesVisible: 'IsGridlinesVisible',
    isOutlineShown: 'IsOutlineShown',
    isPageBreakPreview: 'IsPageBreakPreview',
    isVisible: 'IsVisible',
    isProtected: 'IsProtected',
    isRowColumnHeadersVisible: 'IsRowColumnHeadersVisible',
    isRulerVisible: 'IsRulerVisible',
    isSelected: 'IsSelected',
    tabColor: 'TabColor',
    transitionEntry: 'TransitionEntry',
    transitionEvaluation: 'TransitionEvaluation',
    type: 'Type',
    viewType: 'ViewType',
    visibilityType: 'VisibilityType',
    zoom: 'Zoom',
    cells: 'Cells',
    charts: 'Charts',
    autoShapes: 'AutoShapes',
    oleObjects: 'OleObjects',
    comments: 'Comments',
    pictures: 'Pictures',
    mergedCells: 'MergedCells',
    validations: 'Validations',
    conditionalFormattings: 'ConditionalFormattings',
    hyperlinks: 'Hyperlinks',
  };
  declare links?: Array<Link>;
  declare displayRightToLeft?: boolean;
  declare displayZeros?: boolean;
  declare firstVisibleColumn?: number;
  declare firstVisibleRow?: number;
  declare name?: string;
  declare index?: number;
  declare isGridlinesVisible?: boolean;
  declare isOutlineShown?: boolean;
  declare isPageBreakPreview?: boolean;
  declare isVisible?: boolean;
  declare isProtected?: boolean;
  declare isRowColumnHeadersVisible?: boolean;
  declare isRulerVisible?: boolean;
  declare isSelected?: boolean;
  declare tabColor?: Color;
  declare transitionEntry?: boolean;
  declare transitionEvaluation?: boolean;
  declare type?: string;
  declare viewType?: string;
  declare visibilityType?: string;
  declare zoom?: number;
  declare cells?: LinkElement;
  declare charts?: LinkElement;
  declare autoShapes?: LinkElement;
  declare oleObjects?: LinkElement;
  declare comments?: LinkElement;
  declare pictures?: LinkElement;
  declare mergedCells?: LinkElement;
  declare validations?: LinkElement;
  declare conditionalFormattings?: LinkElement;
  declare hyperlinks?: LinkElement;

  constructor(init: WorksheetInit = {}) {
    super();
    this.links = init.links;
    this.displayRightToLeft = init.displayRightToLeft;
    this.displayZeros = init.displayZeros;
    this.firstVisibleColumn = init.firstVisibleColumn;
    this.firstVisibleRow = init.firstVisibleRow;
    this.name = init.name;
    this.index = init.index;
    this.isGridlinesVisible = init.isGridlinesVisible;
    this.isOutlineShown = init.isOutlineShown;
    this.isPageBreakPreview = init.isPageBreakPreview;
    this.isVisible = init.isVisible;
    this.isProtected = init.isProtected;
    this.isRowColumnHeadersVisible = init.isRowColumnHeadersVisible;
    this.isRulerVisible = init.isRulerVisible;
    this.isSelected = init.isSelected;
    this.tabColor = init.tabColor;
    this.transitionEntry = init.transitionEntry;
    this.transitionEvaluation = init.transitionEvaluation;
    this.type = init.type;
    this.viewType = init.viewType;
    this.visibilityType = init.visibilityType;
    this.zoom = init.zoom;
    this.cells = init.cells;
    this.charts = init.charts;
    this.autoShapes = init.autoShapes;
    this.oleObjects = init.oleObjects;
    this.comments = init.comments;
    this.pictures = init.pictures;
    this.mergedCells = init.mergedCells;
    this.validations = init.validations;
    this.conditionalFormattings = init.conditionalFormattings;
    this.hyperlinks = init.hyperlinks;
  }
}
