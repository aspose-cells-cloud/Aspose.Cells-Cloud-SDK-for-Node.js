// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type TaskData from '../model/task_data.js';

/**
 * PostRunTaskRequest - POST /v3.0/cells/task/runtask
 */
export interface PostRunTaskRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostRunTaskRequest extends RequestOption {
  taskData: TaskData;

  constructor(taskData: TaskData, opts: PostRunTaskRequestOptions = {}) {
    super();
    this.taskData = taskData;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.taskData === undefined || this.taskData === null) {
      missing.push('TaskData');
    }
    if (missing.length > 0) {
      throw new Error('PostRunTaskRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/task/runtask';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.taskData === undefined || this.taskData === null) {
      return null;
    }
    return toJSONValue(this.taskData);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
