// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type ColorFilter from './color_filter.js';
import type CustomFilter from './custom_filter.js';
import type DynamicFilter from './dynamic_filter.js';
import type IconFilter from './icon_filter.js';
import type MultipleFilters from './multiple_filters.js';
import type Top10Filter from './top10_filter.js';

/**
 * FilterColumn
 *
 * Represents a filter for a single column. The Filter object is a member of the Filters collection
 */
export interface FilterColumnInit {
  /** Gets and sets the column offset in the range. */
  fieldIndex?: number;
  /** Gets and sets the type fo filtering data. */
  filterType?: string;
  /** This class contains a property named "MultipleFilters" of type "MultipleFilters" that can be both read and written. */
  multipleFilters?: MultipleFilters;
  colorFilter?: ColorFilter;
  customFilters?: Array<CustomFilter>;
  dynamicFilter?: DynamicFilter;
  iconFilter?: IconFilter;
  top10Filter?: Top10Filter;
  /** Indicates whether the AutoFilter button for this column is visible. */
  visibledropdown?: string;
}

export default class FilterColumn extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fieldIndex: 'FieldIndex',
    filterType: 'FilterType',
    multipleFilters: 'MultipleFilters',
    colorFilter: 'ColorFilter',
    customFilters: 'CustomFilters',
    dynamicFilter: 'DynamicFilter',
    iconFilter: 'IconFilter',
    top10Filter: 'Top10Filter',
    visibledropdown: 'Visibledropdown',
  };
  declare fieldIndex?: number;
  declare filterType?: string;
  declare multipleFilters?: MultipleFilters;
  declare colorFilter?: ColorFilter;
  declare customFilters?: Array<CustomFilter>;
  declare dynamicFilter?: DynamicFilter;
  declare iconFilter?: IconFilter;
  declare top10Filter?: Top10Filter;
  declare visibledropdown?: string;

  constructor(init: FilterColumnInit = {}) {
    super();
    this.fieldIndex = init.fieldIndex;
    this.filterType = init.filterType;
    this.multipleFilters = init.multipleFilters;
    this.colorFilter = init.colorFilter;
    this.customFilters = init.customFilters;
    this.dynamicFilter = init.dynamicFilter;
    this.iconFilter = init.iconFilter;
    this.top10Filter = init.top10Filter;
    this.visibledropdown = init.visibledropdown;
  }
}
