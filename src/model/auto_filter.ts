// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type DataSorter from './data_sorter.js';
import type FilterColumn from './filter_column.js';

/**
 * AutoFilter
 *
 * Represents autofiltering for the specified worksheet.
 */
export interface AutoFilterInit extends LinkElementInit {
  /** Gets the collection of the filter columns. */
  filterColumns?: Array<FilterColumn>;
  /** Represents the range to which the specified AutoFilter applies. */
  range?: string;
  /** Gets the data sorter. */
  sorter?: DataSorter;
  /** Indicates whether the AutoFilter button for this column is visible. */
  showFilterButton?: boolean;
}

export default class AutoFilter extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    filterColumns: 'FilterColumns',
    range: 'Range',
    sorter: 'Sorter',
    showFilterButton: 'ShowFilterButton',
  };
  declare filterColumns?: Array<FilterColumn>;
  declare range?: string;
  declare sorter?: DataSorter;
  declare showFilterButton?: boolean;

  constructor(init: AutoFilterInit = {}) {
    super(init);
    this.filterColumns = init.filterColumns;
    this.range = init.range;
    this.sorter = init.sorter;
    this.showFilterButton = init.showFilterButton;
  }
}
