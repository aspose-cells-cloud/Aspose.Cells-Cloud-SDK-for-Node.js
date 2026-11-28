// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type ChartGlobalizationSettings from './chart_globalization_settings.js';
import type PivotGlobalizationSettings from './pivot_globalization_settings.js';

/**
 * GlobalizationSettings
 *
 * Represents the globalization settings.
 */
export interface GlobalizationSettingsInit {
  /** Gets or sets the globalization settings for Chart. */
  chartSettings?: ChartGlobalizationSettings;
  /** Gets or sets the globalization settings for pivot table. */
  pivotSettings?: PivotGlobalizationSettings;
  /** Gets the separator for list, parameters of function, ...etc. */
  listSeparator?: string;
  /** Gets the separator for rows in array data in formula. */
  rowSeparatorOfFormulaArray?: string;
  /** Gets the separator for the items in array's row data in formula. */
  columnSeparatorOfFormulaArray?: string;
}

export default class GlobalizationSettings extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    chartSettings: 'ChartSettings',
    pivotSettings: 'PivotSettings',
    listSeparator: 'ListSeparator',
    rowSeparatorOfFormulaArray: 'RowSeparatorOfFormulaArray',
    columnSeparatorOfFormulaArray: 'ColumnSeparatorOfFormulaArray',
  };
  declare chartSettings?: ChartGlobalizationSettings;
  declare pivotSettings?: PivotGlobalizationSettings;
  declare listSeparator?: string;
  declare rowSeparatorOfFormulaArray?: string;
  declare columnSeparatorOfFormulaArray?: string;

  constructor(init: GlobalizationSettingsInit = {}) {
    super();
    this.chartSettings = init.chartSettings;
    this.pivotSettings = init.pivotSettings;
    this.listSeparator = init.listSeparator;
    this.rowSeparatorOfFormulaArray = init.rowSeparatorOfFormulaArray;
    this.columnSeparatorOfFormulaArray = init.columnSeparatorOfFormulaArray;
  }
}
