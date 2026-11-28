// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type CellArea from './cell_area.js';
import type PivotField from './pivot_field.js';
import type PivotFilter from './pivot_filter.js';

/**
 * PivotTable
 *
 * Summary description for PivotTable.
 */
export interface PivotTableInit extends LinkElementInit {
  /** Gets the description of the alt text */
  altTextDescription?: string;
  altTextTitle?: string;
  autoFormatType?: string;
  baseFields?: Array<PivotField>;
  columnFields?: Array<PivotField>;
  columnGrand?: boolean;
  columnHeaderCaption?: string;
  columnRange?: CellArea;
  customListSort?: boolean;
  dataBodyRange?: CellArea;
  dataField?: PivotField;
  dataFields?: Array<PivotField>;
  dataSource?: Array<string>;
  displayErrorString?: boolean;
  displayImmediateItems?: boolean;
  displayNullString?: boolean;
  enableDataValueEditing?: boolean;
  enableDrilldown?: boolean;
  enableFieldDialog?: boolean;
  enableFieldList?: boolean;
  enableWizard?: boolean;
  errorString?: string;
  fieldListSortAscending?: boolean;
  grandTotalName?: string;
  hasBlankRows?: boolean;
  indent?: number;
  isAutoFormat?: boolean;
  isGridDropZones?: boolean;
  isMultipleFieldFilters?: boolean;
  isSelected?: boolean;
  itemPrintTitles?: boolean;
  manualUpdate?: boolean;
  mergeLabels?: boolean;
  missingItemsLimit?: string;
  /** Represents pivot table name. */
  name?: string;
  nullString?: string;
  pageFieldOrder?: string;
  pageFields?: Array<PivotField>;
  pageFieldWrapCount?: number;
  pivotFilters?: Array<PivotFilter>;
  pivotTableStyleName?: string;
  pivotTableStyleType?: string;
  preserveFormatting?: boolean;
  printDrill?: boolean;
  printTitles?: boolean;
  refreshDataFlag?: boolean;
  refreshDataOnOpeningFile?: boolean;
  rowFields?: Array<PivotField>;
  rowGrand?: boolean;
  rowHeaderCaption?: string;
  rowRange?: CellArea;
  saveData?: boolean;
  showDataTips?: boolean;
  showDrill?: boolean;
  showEmptyCol?: boolean;
  showEmptyRow?: boolean;
  showMemberPropertyTips?: boolean;
  showPivotStyleColumnHeader?: boolean;
  showPivotStyleColumnStripes?: boolean;
  showPivotStyleLastColumn?: boolean;
  showPivotStyleRowHeader?: boolean;
  showPivotStyleRowStripes?: boolean;
  showRowHeaderCaption?: boolean;
  showValuesRow?: boolean;
  subtotalHiddenPageItems?: boolean;
  tableRange1?: CellArea;
  tableRange2?: CellArea;
  tag?: string;
}

export default class PivotTable extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    altTextDescription: 'AltTextDescription',
    altTextTitle: 'AltTextTitle',
    autoFormatType: 'AutoFormatType',
    baseFields: 'BaseFields',
    columnFields: 'ColumnFields',
    columnGrand: 'ColumnGrand',
    columnHeaderCaption: 'ColumnHeaderCaption',
    columnRange: 'ColumnRange',
    customListSort: 'CustomListSort',
    dataBodyRange: 'DataBodyRange',
    dataField: 'DataField',
    dataFields: 'DataFields',
    dataSource: 'DataSource',
    displayErrorString: 'DisplayErrorString',
    displayImmediateItems: 'DisplayImmediateItems',
    displayNullString: 'DisplayNullString',
    enableDataValueEditing: 'EnableDataValueEditing',
    enableDrilldown: 'EnableDrilldown',
    enableFieldDialog: 'EnableFieldDialog',
    enableFieldList: 'EnableFieldList',
    enableWizard: 'EnableWizard',
    errorString: 'ErrorString',
    fieldListSortAscending: 'FieldListSortAscending',
    grandTotalName: 'GrandTotalName',
    hasBlankRows: 'HasBlankRows',
    indent: 'Indent',
    isAutoFormat: 'IsAutoFormat',
    isGridDropZones: 'IsGridDropZones',
    isMultipleFieldFilters: 'IsMultipleFieldFilters',
    isSelected: 'IsSelected',
    itemPrintTitles: 'ItemPrintTitles',
    manualUpdate: 'ManualUpdate',
    mergeLabels: 'MergeLabels',
    missingItemsLimit: 'MissingItemsLimit',
    name: 'Name',
    nullString: 'NullString',
    pageFieldOrder: 'PageFieldOrder',
    pageFields: 'PageFields',
    pageFieldWrapCount: 'PageFieldWrapCount',
    pivotFilters: 'PivotFilters',
    pivotTableStyleName: 'PivotTableStyleName',
    pivotTableStyleType: 'PivotTableStyleType',
    preserveFormatting: 'PreserveFormatting',
    printDrill: 'PrintDrill',
    printTitles: 'PrintTitles',
    refreshDataFlag: 'RefreshDataFlag',
    refreshDataOnOpeningFile: 'RefreshDataOnOpeningFile',
    rowFields: 'RowFields',
    rowGrand: 'RowGrand',
    rowHeaderCaption: 'RowHeaderCaption',
    rowRange: 'RowRange',
    saveData: 'SaveData',
    showDataTips: 'ShowDataTips',
    showDrill: 'ShowDrill',
    showEmptyCol: 'ShowEmptyCol',
    showEmptyRow: 'ShowEmptyRow',
    showMemberPropertyTips: 'ShowMemberPropertyTips',
    showPivotStyleColumnHeader: 'ShowPivotStyleColumnHeader',
    showPivotStyleColumnStripes: 'ShowPivotStyleColumnStripes',
    showPivotStyleLastColumn: 'ShowPivotStyleLastColumn',
    showPivotStyleRowHeader: 'ShowPivotStyleRowHeader',
    showPivotStyleRowStripes: 'ShowPivotStyleRowStripes',
    showRowHeaderCaption: 'ShowRowHeaderCaption',
    showValuesRow: 'ShowValuesRow',
    subtotalHiddenPageItems: 'SubtotalHiddenPageItems',
    tableRange1: 'TableRange1',
    tableRange2: 'TableRange2',
    tag: 'Tag',
  };
  declare altTextDescription?: string;
  declare altTextTitle?: string;
  declare autoFormatType?: string;
  declare baseFields?: Array<PivotField>;
  declare columnFields?: Array<PivotField>;
  declare columnGrand?: boolean;
  declare columnHeaderCaption?: string;
  declare columnRange?: CellArea;
  declare customListSort?: boolean;
  declare dataBodyRange?: CellArea;
  declare dataField?: PivotField;
  declare dataFields?: Array<PivotField>;
  declare dataSource?: Array<string>;
  declare displayErrorString?: boolean;
  declare displayImmediateItems?: boolean;
  declare displayNullString?: boolean;
  declare enableDataValueEditing?: boolean;
  declare enableDrilldown?: boolean;
  declare enableFieldDialog?: boolean;
  declare enableFieldList?: boolean;
  declare enableWizard?: boolean;
  declare errorString?: string;
  declare fieldListSortAscending?: boolean;
  declare grandTotalName?: string;
  declare hasBlankRows?: boolean;
  declare indent?: number;
  declare isAutoFormat?: boolean;
  declare isGridDropZones?: boolean;
  declare isMultipleFieldFilters?: boolean;
  declare isSelected?: boolean;
  declare itemPrintTitles?: boolean;
  declare manualUpdate?: boolean;
  declare mergeLabels?: boolean;
  declare missingItemsLimit?: string;
  declare name?: string;
  declare nullString?: string;
  declare pageFieldOrder?: string;
  declare pageFields?: Array<PivotField>;
  declare pageFieldWrapCount?: number;
  declare pivotFilters?: Array<PivotFilter>;
  declare pivotTableStyleName?: string;
  declare pivotTableStyleType?: string;
  declare preserveFormatting?: boolean;
  declare printDrill?: boolean;
  declare printTitles?: boolean;
  declare refreshDataFlag?: boolean;
  declare refreshDataOnOpeningFile?: boolean;
  declare rowFields?: Array<PivotField>;
  declare rowGrand?: boolean;
  declare rowHeaderCaption?: string;
  declare rowRange?: CellArea;
  declare saveData?: boolean;
  declare showDataTips?: boolean;
  declare showDrill?: boolean;
  declare showEmptyCol?: boolean;
  declare showEmptyRow?: boolean;
  declare showMemberPropertyTips?: boolean;
  declare showPivotStyleColumnHeader?: boolean;
  declare showPivotStyleColumnStripes?: boolean;
  declare showPivotStyleLastColumn?: boolean;
  declare showPivotStyleRowHeader?: boolean;
  declare showPivotStyleRowStripes?: boolean;
  declare showRowHeaderCaption?: boolean;
  declare showValuesRow?: boolean;
  declare subtotalHiddenPageItems?: boolean;
  declare tableRange1?: CellArea;
  declare tableRange2?: CellArea;
  declare tag?: string;

  constructor(init: PivotTableInit = {}) {
    super(init);
    this.altTextDescription = init.altTextDescription;
    this.altTextTitle = init.altTextTitle;
    this.autoFormatType = init.autoFormatType;
    this.baseFields = init.baseFields;
    this.columnFields = init.columnFields;
    this.columnGrand = init.columnGrand;
    this.columnHeaderCaption = init.columnHeaderCaption;
    this.columnRange = init.columnRange;
    this.customListSort = init.customListSort;
    this.dataBodyRange = init.dataBodyRange;
    this.dataField = init.dataField;
    this.dataFields = init.dataFields;
    this.dataSource = init.dataSource;
    this.displayErrorString = init.displayErrorString;
    this.displayImmediateItems = init.displayImmediateItems;
    this.displayNullString = init.displayNullString;
    this.enableDataValueEditing = init.enableDataValueEditing;
    this.enableDrilldown = init.enableDrilldown;
    this.enableFieldDialog = init.enableFieldDialog;
    this.enableFieldList = init.enableFieldList;
    this.enableWizard = init.enableWizard;
    this.errorString = init.errorString;
    this.fieldListSortAscending = init.fieldListSortAscending;
    this.grandTotalName = init.grandTotalName;
    this.hasBlankRows = init.hasBlankRows;
    this.indent = init.indent;
    this.isAutoFormat = init.isAutoFormat;
    this.isGridDropZones = init.isGridDropZones;
    this.isMultipleFieldFilters = init.isMultipleFieldFilters;
    this.isSelected = init.isSelected;
    this.itemPrintTitles = init.itemPrintTitles;
    this.manualUpdate = init.manualUpdate;
    this.mergeLabels = init.mergeLabels;
    this.missingItemsLimit = init.missingItemsLimit;
    this.name = init.name;
    this.nullString = init.nullString;
    this.pageFieldOrder = init.pageFieldOrder;
    this.pageFields = init.pageFields;
    this.pageFieldWrapCount = init.pageFieldWrapCount;
    this.pivotFilters = init.pivotFilters;
    this.pivotTableStyleName = init.pivotTableStyleName;
    this.pivotTableStyleType = init.pivotTableStyleType;
    this.preserveFormatting = init.preserveFormatting;
    this.printDrill = init.printDrill;
    this.printTitles = init.printTitles;
    this.refreshDataFlag = init.refreshDataFlag;
    this.refreshDataOnOpeningFile = init.refreshDataOnOpeningFile;
    this.rowFields = init.rowFields;
    this.rowGrand = init.rowGrand;
    this.rowHeaderCaption = init.rowHeaderCaption;
    this.rowRange = init.rowRange;
    this.saveData = init.saveData;
    this.showDataTips = init.showDataTips;
    this.showDrill = init.showDrill;
    this.showEmptyCol = init.showEmptyCol;
    this.showEmptyRow = init.showEmptyRow;
    this.showMemberPropertyTips = init.showMemberPropertyTips;
    this.showPivotStyleColumnHeader = init.showPivotStyleColumnHeader;
    this.showPivotStyleColumnStripes = init.showPivotStyleColumnStripes;
    this.showPivotStyleLastColumn = init.showPivotStyleLastColumn;
    this.showPivotStyleRowHeader = init.showPivotStyleRowHeader;
    this.showPivotStyleRowStripes = init.showPivotStyleRowStripes;
    this.showRowHeaderCaption = init.showRowHeaderCaption;
    this.showValuesRow = init.showValuesRow;
    this.subtotalHiddenPageItems = init.subtotalHiddenPageItems;
    this.tableRange1 = init.tableRange1;
    this.tableRange2 = init.tableRange2;
    this.tag = init.tag;
  }
}
