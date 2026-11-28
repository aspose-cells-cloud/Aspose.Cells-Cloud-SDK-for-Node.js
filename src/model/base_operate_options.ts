// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * BaseOperateOptions
 *
 * Abstract base class - subclassed by the models that declare it as
 * their ParentName; not meant to be instantiated directly.
 */
export interface BaseOperateOptionsInit {
  /** The property "Name" is a virtual string type with a public access modifier and a default value of an empty string. */
  name?: string;
}

export default class BaseOperateOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
  };
  declare name?: string;

  constructor(init: BaseOperateOptionsInit = {}) {
    super();
    this.name = init.name;
  }
}
