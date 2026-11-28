// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * AbstractCalculationMonitor
 *
 * Monitor for user to track the progress of formula calculation.
 */
export interface AbstractCalculationMonitorInit {
  /** Gets the old value of the calculated cell. Should be used only in and . */
  originalValue?: Record<string, any>;
  /** Whether the cell's value has been changed after the calculation. Should be used only in . */
  valueChanged?: boolean;
  /** Gets the newly calculated value of the cell. Should be used only in . */
  calculatedValue?: Record<string, any>;
}

export default class AbstractCalculationMonitor extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    originalValue: 'OriginalValue',
    valueChanged: 'ValueChanged',
    calculatedValue: 'CalculatedValue',
  };
  declare originalValue?: Record<string, any>;
  declare valueChanged?: boolean;
  declare calculatedValue?: Record<string, any>;

  constructor(init: AbstractCalculationMonitorInit = {}) {
    super();
    this.originalValue = init.originalValue;
    this.valueChanged = init.valueChanged;
    this.calculatedValue = init.calculatedValue;
  }
}
