// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * AppliedOperate
 *
 * A data operation that is used to obtain a query of data.
 *
 * Abstract base class - subclassed by the models that declare it as
 * their ParentName; not meant to be instantiated directly.
 */
export interface AppliedOperateInit {
  /** Property summary: Utilizes a custom JSON converter to serialize and deserialize an enum property. */
  appliedOperateType?: string;
}

export default class AppliedOperate extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    appliedOperateType: 'AppliedOperateType',
  };
  declare appliedOperateType?: string;

  constructor(init: AppliedOperateInit = {}) {
    super();
    this.appliedOperateType = init.appliedOperateType;
  }
}
