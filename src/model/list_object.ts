// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type AutoFilter from './auto_filter.js';
import type ListColumn from './list_column.js';
import type Range from './range.js';
import type XmlMap from './xml_map.js';

/**
 * ListObject
 *
 * Represents a list object on a worksheet. The ListObject object is a member of the ListObjects collection. The ListObjects collection contains all the list objects on a worksheet.
 */
export interface ListObjectInit extends LinkElementInit {
  /** Gets auto filter. */
  autoFilter?: AutoFilter;
  /** Gets and sets the display name. */
  displayName?: string;
  /** Gets the start column of the range. */
  startColumn?: number;
  /** Gets the start row of the range. */
  startRow?: number;
  /** Gets the end column of the range. */
  endColumn?: number;
  /** Gets the end row of the range. */
  endRow?: number;
  /** Gets ListColumns of the ListObject. */
  listColumns?: Array<ListColumn>;
  /** Gets and sets whether this ListObject show header row. */
  showHeaderRow?: boolean;
  /** Indicates whether column stripe formatting is applied. */
  showTableStyleColumnStripes?: boolean;
  /** Indicates whether the first column in the table should have the style applied. */
  showTableStyleFirstColumn?: boolean;
  /** Indicates whether the last column in the table should have the style applied. */
  showTableStyleLastColumn?: boolean;
  /** Indicates whether row stripe formatting is applied. */
  showTableStyleRowStripes?: boolean;
  /** Gets and sets whether this ListObject show total row. */
  showTotals?: boolean;
  /** Gets and sets the table style name. */
  tableStyleName?: string;
  /** Gets and the built-in table style. */
  tableStyleType?: string;
  /** Gets the data range of the ListObject. */
  dataRange?: Range;
  /** Gets the data source type of the table. */
  dataSourceType?: string;
  /** Gets and sets the comment of the table. */
  comment?: string;
  /** Gets an used for this list. */
  xmlMap?: XmlMap;
  /** Gets and sets the alternative text. */
  alternativeText?: string;
  /** Gets and sets the alternative description. */
  alternativeDescription?: string;
}

export default class ListObject extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoFilter: 'AutoFilter',
    displayName: 'DisplayName',
    startColumn: 'StartColumn',
    startRow: 'StartRow',
    endColumn: 'EndColumn',
    endRow: 'EndRow',
    listColumns: 'ListColumns',
    showHeaderRow: 'ShowHeaderRow',
    showTableStyleColumnStripes: 'ShowTableStyleColumnStripes',
    showTableStyleFirstColumn: 'ShowTableStyleFirstColumn',
    showTableStyleLastColumn: 'ShowTableStyleLastColumn',
    showTableStyleRowStripes: 'ShowTableStyleRowStripes',
    showTotals: 'ShowTotals',
    tableStyleName: 'TableStyleName',
    tableStyleType: 'TableStyleType',
    dataRange: 'DataRange',
    dataSourceType: 'DataSourceType',
    comment: 'Comment',
    xmlMap: 'XmlMap',
    alternativeText: 'AlternativeText',
    alternativeDescription: 'AlternativeDescription',
  };
  declare autoFilter?: AutoFilter;
  declare displayName?: string;
  declare startColumn?: number;
  declare startRow?: number;
  declare endColumn?: number;
  declare endRow?: number;
  declare listColumns?: Array<ListColumn>;
  declare showHeaderRow?: boolean;
  declare showTableStyleColumnStripes?: boolean;
  declare showTableStyleFirstColumn?: boolean;
  declare showTableStyleLastColumn?: boolean;
  declare showTableStyleRowStripes?: boolean;
  declare showTotals?: boolean;
  declare tableStyleName?: string;
  declare tableStyleType?: string;
  declare dataRange?: Range;
  declare dataSourceType?: string;
  declare comment?: string;
  declare xmlMap?: XmlMap;
  declare alternativeText?: string;
  declare alternativeDescription?: string;

  constructor(init: ListObjectInit = {}) {
    super(init);
    this.autoFilter = init.autoFilter;
    this.displayName = init.displayName;
    this.startColumn = init.startColumn;
    this.startRow = init.startRow;
    this.endColumn = init.endColumn;
    this.endRow = init.endRow;
    this.listColumns = init.listColumns;
    this.showHeaderRow = init.showHeaderRow;
    this.showTableStyleColumnStripes = init.showTableStyleColumnStripes;
    this.showTableStyleFirstColumn = init.showTableStyleFirstColumn;
    this.showTableStyleLastColumn = init.showTableStyleLastColumn;
    this.showTableStyleRowStripes = init.showTableStyleRowStripes;
    this.showTotals = init.showTotals;
    this.tableStyleName = init.tableStyleName;
    this.tableStyleType = init.tableStyleType;
    this.dataRange = init.dataRange;
    this.dataSourceType = init.dataSourceType;
    this.comment = init.comment;
    this.xmlMap = init.xmlMap;
    this.alternativeText = init.alternativeText;
    this.alternativeDescription = init.alternativeDescription;
  }
}
