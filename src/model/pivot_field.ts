// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type PivotItem from './pivot_item.js';

/**
 * PivotField
 *
 * Represents a field in a PivotTable report.
 */
export interface PivotFieldInit {
  /** Represent the number of top or bottom items that are automatically shown in the specified PivotTable field. */
  autoShowCount?: number;
  autoShowField?: number;
  autoSortField?: number;
  baseField?: number;
  baseIndex?: number;
  baseItem?: number;
  baseItemPosition?: string;
  currentPageItem?: number;
  dataDisplayFormat?: string;
  displayName?: string;
  dragToColumn?: boolean;
  dragToData?: boolean;
  dragToHide?: boolean;
  dragToPage?: boolean;
  dragToRow?: boolean;
  function?: string;
  insertBlankRow?: boolean;
  isAscendShow?: boolean;
  isAscendSort?: boolean;
  isAutoShow?: boolean;
  isAutoSort?: boolean;
  isAutoSubtotals?: boolean;
  isCalculatedField?: boolean;
  isIncludeNewItemsInFilter?: boolean;
  isInsertPageBreaksBetweenItems?: boolean;
  isMultipleItemSelectionAllowed?: boolean;
  isRepeatItemLabels?: boolean;
  itemCount?: number;
  items?: Array<string>;
  name?: string;
  number?: number;
  numberFormat?: string;
  originalItems?: Array<string>;
  pivotItems?: Array<PivotItem>;
  position?: number;
  showAllItems?: boolean;
  showCompact?: boolean;
  showInOutlineForm?: boolean;
  showSubtotalAtTop?: boolean;
}

export default class PivotField extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoShowCount: 'AutoShowCount',
    autoShowField: 'AutoShowField',
    autoSortField: 'AutoSortField',
    baseField: 'BaseField',
    baseIndex: 'BaseIndex',
    baseItem: 'BaseItem',
    baseItemPosition: 'BaseItemPosition',
    currentPageItem: 'CurrentPageItem',
    dataDisplayFormat: 'DataDisplayFormat',
    displayName: 'DisplayName',
    dragToColumn: 'DragToColumn',
    dragToData: 'DragToData',
    dragToHide: 'DragToHide',
    dragToPage: 'DragToPage',
    dragToRow: 'DragToRow',
    function: 'Function',
    insertBlankRow: 'InsertBlankRow',
    isAscendShow: 'IsAscendShow',
    isAscendSort: 'IsAscendSort',
    isAutoShow: 'IsAutoShow',
    isAutoSort: 'IsAutoSort',
    isAutoSubtotals: 'IsAutoSubtotals',
    isCalculatedField: 'IsCalculatedField',
    isIncludeNewItemsInFilter: 'IsIncludeNewItemsInFilter',
    isInsertPageBreaksBetweenItems: 'IsInsertPageBreaksBetweenItems',
    isMultipleItemSelectionAllowed: 'IsMultipleItemSelectionAllowed',
    isRepeatItemLabels: 'IsRepeatItemLabels',
    itemCount: 'ItemCount',
    items: 'Items',
    name: 'Name',
    number: 'Number',
    numberFormat: 'NumberFormat',
    originalItems: 'OriginalItems',
    pivotItems: 'PivotItems',
    position: 'Position',
    showAllItems: 'ShowAllItems',
    showCompact: 'ShowCompact',
    showInOutlineForm: 'ShowInOutlineForm',
    showSubtotalAtTop: 'ShowSubtotalAtTop',
  };
  declare autoShowCount?: number;
  declare autoShowField?: number;
  declare autoSortField?: number;
  declare baseField?: number;
  declare baseIndex?: number;
  declare baseItem?: number;
  declare baseItemPosition?: string;
  declare currentPageItem?: number;
  declare dataDisplayFormat?: string;
  declare displayName?: string;
  declare dragToColumn?: boolean;
  declare dragToData?: boolean;
  declare dragToHide?: boolean;
  declare dragToPage?: boolean;
  declare dragToRow?: boolean;
  declare function?: string;
  declare insertBlankRow?: boolean;
  declare isAscendShow?: boolean;
  declare isAscendSort?: boolean;
  declare isAutoShow?: boolean;
  declare isAutoSort?: boolean;
  declare isAutoSubtotals?: boolean;
  declare isCalculatedField?: boolean;
  declare isIncludeNewItemsInFilter?: boolean;
  declare isInsertPageBreaksBetweenItems?: boolean;
  declare isMultipleItemSelectionAllowed?: boolean;
  declare isRepeatItemLabels?: boolean;
  declare itemCount?: number;
  declare items?: Array<string>;
  declare name?: string;
  declare number?: number;
  declare numberFormat?: string;
  declare originalItems?: Array<string>;
  declare pivotItems?: Array<PivotItem>;
  declare position?: number;
  declare showAllItems?: boolean;
  declare showCompact?: boolean;
  declare showInOutlineForm?: boolean;
  declare showSubtotalAtTop?: boolean;

  constructor(init: PivotFieldInit = {}) {
    super();
    this.autoShowCount = init.autoShowCount;
    this.autoShowField = init.autoShowField;
    this.autoSortField = init.autoSortField;
    this.baseField = init.baseField;
    this.baseIndex = init.baseIndex;
    this.baseItem = init.baseItem;
    this.baseItemPosition = init.baseItemPosition;
    this.currentPageItem = init.currentPageItem;
    this.dataDisplayFormat = init.dataDisplayFormat;
    this.displayName = init.displayName;
    this.dragToColumn = init.dragToColumn;
    this.dragToData = init.dragToData;
    this.dragToHide = init.dragToHide;
    this.dragToPage = init.dragToPage;
    this.dragToRow = init.dragToRow;
    this.function = init.function;
    this.insertBlankRow = init.insertBlankRow;
    this.isAscendShow = init.isAscendShow;
    this.isAscendSort = init.isAscendSort;
    this.isAutoShow = init.isAutoShow;
    this.isAutoSort = init.isAutoSort;
    this.isAutoSubtotals = init.isAutoSubtotals;
    this.isCalculatedField = init.isCalculatedField;
    this.isIncludeNewItemsInFilter = init.isIncludeNewItemsInFilter;
    this.isInsertPageBreaksBetweenItems = init.isInsertPageBreaksBetweenItems;
    this.isMultipleItemSelectionAllowed = init.isMultipleItemSelectionAllowed;
    this.isRepeatItemLabels = init.isRepeatItemLabels;
    this.itemCount = init.itemCount;
    this.items = init.items;
    this.name = init.name;
    this.number = init.number;
    this.numberFormat = init.numberFormat;
    this.originalItems = init.originalItems;
    this.pivotItems = init.pivotItems;
    this.position = init.position;
    this.showAllItems = init.showAllItems;
    this.showCompact = init.showCompact;
    this.showInOutlineForm = init.showInOutlineForm;
    this.showSubtotalAtTop = init.showSubtotalAtTop;
  }
}
