// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type AbstractCalculationEngine from './abstract_calculation_engine.js';
import type AbstractCalculationMonitor from './abstract_calculation_monitor.js';
import type Workbook from './workbook.js';

/**
 * CalculationOptions
 *
 * Represents options for calculation.
 */
export interface CalculationOptionsInit {
  /** Specifies the stack size for calculating cells recursively. */
  calcStackSize?: number;
  /** Indicates whether errors encountered while calculating formulas should be ignored. The error may be unsupported function, external links, etc. The default value is true. */
  ignoreError?: boolean;
  /** Specifies the strategy for processing precision of calculation. */
  precisionStrategy?: string;
  /** Indicates whether calculate the dependent cells recursively when calculating one cell and it depends on other cells. The default value is true. */
  recursive?: boolean;
  /** The custom formula calculation engine to extend the default calculation engine of Aspose.Cells. */
  customEngine?: AbstractCalculationEngine;
  /** The monitor for user to track the progress of formula calculation. */
  calculationMonitor?: AbstractCalculationMonitor;
  /** Specifies the data sources for external links used in formulas. */
  linkedDataSources?: Array<Workbook>;
}

export default class CalculationOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    calcStackSize: 'CalcStackSize',
    ignoreError: 'IgnoreError',
    precisionStrategy: 'PrecisionStrategy',
    recursive: 'Recursive',
    customEngine: 'CustomEngine',
    calculationMonitor: 'CalculationMonitor',
    linkedDataSources: 'LinkedDataSources',
  };
  declare calcStackSize?: number;
  declare ignoreError?: boolean;
  declare precisionStrategy?: string;
  declare recursive?: boolean;
  declare customEngine?: AbstractCalculationEngine;
  declare calculationMonitor?: AbstractCalculationMonitor;
  declare linkedDataSources?: Array<Workbook>;

  constructor(init: CalculationOptionsInit = {}) {
    super();
    this.calcStackSize = init.calcStackSize;
    this.ignoreError = init.ignoreError;
    this.precisionStrategy = init.precisionStrategy;
    this.recursive = init.recursive;
    this.customEngine = init.customEngine;
    this.calculationMonitor = init.calculationMonitor;
    this.linkedDataSources = init.linkedDataSources;
  }
}
