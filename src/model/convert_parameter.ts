// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ConvertParameter
 *
 * Indicates convert parameter
 */
export interface ConvertParameterInit {
  /** A property "Name" of type string with a getter and setter is declared in the class. */
  name?: string;
  value?: string;
}

export default class ConvertParameter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    value: 'Value',
  };
  declare name?: string;
  declare value?: string;

  constructor(init: ConvertParameterInit = {}) {
    super();
    this.name = init.name;
    this.value = init.value;
  }
}
