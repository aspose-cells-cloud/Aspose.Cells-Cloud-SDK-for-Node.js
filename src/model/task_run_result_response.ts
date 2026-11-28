// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TaskRunResult from './task_run_result.js';

/**
 * TaskRunResultResponse
 *
 * Represents the TaskRunResult Response.
 */
export interface TaskRunResultResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "TaskRunResult" of type "TaskRunResult" that can be both accessed and modified. */
  taskRunResult?: TaskRunResult;
}

export default class TaskRunResultResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    taskRunResult: 'TaskRunResult',
  };
  declare taskRunResult?: TaskRunResult;

  constructor(init: TaskRunResultResponseInit = {}) {
    super(init);
    this.taskRunResult = init.taskRunResult;
  }
}
