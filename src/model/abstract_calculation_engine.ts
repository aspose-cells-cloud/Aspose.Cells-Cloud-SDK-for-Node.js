// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * AbstractCalculationEngine
 *
 * Represents user's custom calculation engine to extend the default calculation engine of Aspose.Cells.
 */
export interface AbstractCalculationEngineInit {
  /** Indicates whether this engine needs the literal text of parameter while doing calculation. Default value is false. */
  isParamLiteralRequired?: boolean;
  /** Indicates whether this engine needs the parameter to be calculated in array mode. Default value is false. If is required when calculating custom functions, this property needs to be set as true. */
  isParamArrayModeRequired?: boolean;
  /** Whether built-in functions that have been supported by the built-in engine should be checked and processed by this implementation. Default is false. If user needs to change the calculation logic of some built-in functions, this property should be set as true. Otherwise please leave this property as false for performance consideration. */
  processBuiltInFunctions?: boolean;
}

export default class AbstractCalculationEngine extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    isParamLiteralRequired: 'IsParamLiteralRequired',
    isParamArrayModeRequired: 'IsParamArrayModeRequired',
    processBuiltInFunctions: 'ProcessBuiltInFunctions',
  };
  declare isParamLiteralRequired?: boolean;
  declare isParamArrayModeRequired?: boolean;
  declare processBuiltInFunctions?: boolean;

  constructor(init: AbstractCalculationEngineInit = {}) {
    super();
    this.isParamLiteralRequired = init.isParamLiteralRequired;
    this.isParamArrayModeRequired = init.isParamArrayModeRequired;
    this.processBuiltInFunctions = init.processBuiltInFunctions;
  }
}
