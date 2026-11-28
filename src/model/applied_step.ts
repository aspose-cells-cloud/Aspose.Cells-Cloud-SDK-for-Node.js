// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type AppliedOperate from './applied_operate.js';

/**
 * AppliedStep
 *
 * Each data manipulation step that is performed when you get the query data.
 */
export interface AppliedStepInit {
  /** Data manipulation step name. */
  stepName?: string;
  /** Data manipulation name. */
  appliedOperate?: AppliedOperate;
}

export default class AppliedStep extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    stepName: 'StepName',
    appliedOperate: 'AppliedOperate',
  };
  declare stepName?: string;
  declare appliedOperate?: AppliedOperate;

  constructor(init: AppliedStepInit = {}) {
    super();
    this.stepName = init.stepName;
    this.appliedOperate = init.appliedOperate;
  }
}
