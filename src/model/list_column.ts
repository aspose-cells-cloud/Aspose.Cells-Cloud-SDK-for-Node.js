// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Range from './range.js';

/**
 * ListColumn
 *
 * Represents a column in a Table.
 */
export interface ListColumnInit {
  /** Gets and sets the name of the column. */
  name?: string;
  /** Gets the range of this list column. */
  range?: Range;
  /** Gets and sets the type of calculation in the Totals row of the list column. */
  totalsCalculation?: string;
  /** Gets and sets the formula of the list column. */
  formula?: string;
  /** Gets and sets the display labels of total row. */
  totalsRowLabel?: string;
}

export default class ListColumn extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    range: 'Range',
    totalsCalculation: 'TotalsCalculation',
    formula: 'Formula',
    totalsRowLabel: 'TotalsRowLabel',
  };
  declare name?: string;
  declare range?: Range;
  declare totalsCalculation?: string;
  declare formula?: string;
  declare totalsRowLabel?: string;

  constructor(init: ListColumnInit = {}) {
    super();
    this.name = init.name;
    this.range = init.range;
    this.totalsCalculation = init.totalsCalculation;
    this.formula = init.formula;
    this.totalsRowLabel = init.totalsRowLabel;
  }
}
