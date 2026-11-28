// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * FormulaSettings
 *
 * Settings of formulas and calculation.
 */
export interface FormulaSettingsInit {
  /** Indicates whether the application is required to perform a full calculation when the workbook is opened. */
  calculateOnOpen?: boolean;
  /** Indicates whether recalculate the workbook before saving the document, when in manual calculation mode. */
  calculateOnSave?: boolean;
  /** Indicates whether calculates all formulas every time when a calculation is triggered. */
  forceFullCalculation?: boolean;
  /** Gets or sets the mode for workbook calculation in ms excel. */
  calculationMode?: string;
  /** Specifies the version of the calculation engine used to calculate values in the workbook. */
  calculationId?: string;
  /** Indicates whether enable iterative calculation to resolve circular references. */
  enableIterativeCalculation?: boolean;
  /** The maximum iterations to resolve a circular reference. */
  maxIteration?: number;
  /** The maximum change to resolve a circular reference. */
  maxChange?: number;
  /** Whether the precision of calculated result be set as they are displayed while calculating formulas */
  precisionAsDisplayed?: boolean;
  /** Whether enable calculation chain for formulas. Default is false. */
  enableCalculationChain?: boolean;
  /** Indicates whether preserve those spaces and line breaks that are padded between formula tokens while getting and setting formulas. Default value is false. */
  preservePaddingSpaces?: boolean;
}

export default class FormulaSettings extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    calculateOnOpen: 'CalculateOnOpen',
    calculateOnSave: 'CalculateOnSave',
    forceFullCalculation: 'ForceFullCalculation',
    calculationMode: 'CalculationMode',
    calculationId: 'CalculationId',
    enableIterativeCalculation: 'EnableIterativeCalculation',
    maxIteration: 'MaxIteration',
    maxChange: 'MaxChange',
    precisionAsDisplayed: 'PrecisionAsDisplayed',
    enableCalculationChain: 'EnableCalculationChain',
    preservePaddingSpaces: 'PreservePaddingSpaces',
  };
  declare calculateOnOpen?: boolean;
  declare calculateOnSave?: boolean;
  declare forceFullCalculation?: boolean;
  declare calculationMode?: string;
  declare calculationId?: string;
  declare enableIterativeCalculation?: boolean;
  declare maxIteration?: number;
  declare maxChange?: number;
  declare precisionAsDisplayed?: boolean;
  declare enableCalculationChain?: boolean;
  declare preservePaddingSpaces?: boolean;

  constructor(init: FormulaSettingsInit = {}) {
    super();
    this.calculateOnOpen = init.calculateOnOpen;
    this.calculateOnSave = init.calculateOnSave;
    this.forceFullCalculation = init.forceFullCalculation;
    this.calculationMode = init.calculationMode;
    this.calculationId = init.calculationId;
    this.enableIterativeCalculation = init.enableIterativeCalculation;
    this.maxIteration = init.maxIteration;
    this.maxChange = init.maxChange;
    this.precisionAsDisplayed = init.precisionAsDisplayed;
    this.enableCalculationChain = init.enableCalculationChain;
    this.preservePaddingSpaces = init.preservePaddingSpaces;
  }
}
