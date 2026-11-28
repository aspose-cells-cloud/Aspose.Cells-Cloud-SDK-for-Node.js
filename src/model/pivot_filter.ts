// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type AutoFilter from './auto_filter.js';
import type Top10Filter from './top10_filter.js';

/**
 * PivotFilter
 *
 * Represents a PivotFilter in PivotFilter Collection.
 */
export interface PivotFilterInit {
  /** Gets the autofilter of the pivot filter. */
  autoFilter?: AutoFilter;
  /** Gets the Evaluation Order of the pivot filter. */
  evaluationOrder?: number;
  /** Gets the field index of the pivot filter. */
  fieldIndex?: number;
  /** Gets the autofilter type of the pivot filter. */
  filterType?: string;
  /** Gets the measure field index of the pivot filter. */
  valueFieldIndex?: number;
  /** Gets the member property field index of the pivot filter. */
  memberPropertyFieldIndex?: number;
  /** Gets the name of the pivot filter. */
  name?: string;
  /** Gets the string value1 of the label pivot filter. */
  value1?: string;
  /** Gets the string value2 of the label pivot filter. */
  value2?: string;
  /** A property that allows for setting and getting a Top10Filter object for filtering data. */
  top10Filter?: Top10Filter;
}

export default class PivotFilter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoFilter: 'AutoFilter',
    evaluationOrder: 'EvaluationOrder',
    fieldIndex: 'FieldIndex',
    filterType: 'FilterType',
    valueFieldIndex: 'ValueFieldIndex',
    memberPropertyFieldIndex: 'MemberPropertyFieldIndex',
    name: 'Name',
    value1: 'Value1',
    value2: 'Value2',
    top10Filter: 'Top10Filter',
  };
  declare autoFilter?: AutoFilter;
  declare evaluationOrder?: number;
  declare fieldIndex?: number;
  declare filterType?: string;
  declare valueFieldIndex?: number;
  declare memberPropertyFieldIndex?: number;
  declare name?: string;
  declare value1?: string;
  declare value2?: string;
  declare top10Filter?: Top10Filter;

  constructor(init: PivotFilterInit = {}) {
    super();
    this.autoFilter = init.autoFilter;
    this.evaluationOrder = init.evaluationOrder;
    this.fieldIndex = init.fieldIndex;
    this.filterType = init.filterType;
    this.valueFieldIndex = init.valueFieldIndex;
    this.memberPropertyFieldIndex = init.memberPropertyFieldIndex;
    this.name = init.name;
    this.value1 = init.value1;
    this.value2 = init.value2;
    this.top10Filter = init.top10Filter;
  }
}
