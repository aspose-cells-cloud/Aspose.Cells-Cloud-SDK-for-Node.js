// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type TaskDescription from './task_description.js';

/**
 * TaskData
 *
 * Represents task data.
 */
export interface TaskDataInit {
  /** Represents task description list. */
  tasks?: Array<TaskDescription>;
}

export default class TaskData extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    tasks: 'Tasks',
  };
  declare tasks?: Array<TaskDescription>;

  constructor(init: TaskDataInit = {}) {
    super();
    this.tasks = init.tasks;
  }
}
