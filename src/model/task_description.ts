// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type TaskParameter from './task_parameter.js';

/**
 * TaskDescription
 *
 * Represents task description.
 */
export interface TaskDescriptionInit {
  /** Represents task type. */
  taskType?: string;
  /** Represents task parameter. */
  taskParameter?: TaskParameter;
}

export default class TaskDescription extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    taskType: 'TaskType',
    taskParameter: 'TaskParameter',
  };
  declare taskType?: string;
  declare taskParameter?: TaskParameter;

  constructor(init: TaskDescriptionInit = {}) {
    super();
    this.taskType = init.taskType;
    this.taskParameter = init.taskParameter;
  }
}
