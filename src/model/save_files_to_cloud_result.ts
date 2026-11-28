// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskRunResult, { TaskRunResultInit } from './task_run_result.js';
import type Link from './link.js';

/**
 * SaveFilesToCloudResult
 *
 * Represents save file to cloud result.
 */
export interface SaveFilesToCloudResultInit extends TaskRunResultInit {
  /** This class has a property named SavedFiles of type List Link. */
  savedFiles?: Array<Link>;
}

export default class SaveFilesToCloudResult extends TaskRunResult {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    savedFiles: 'SavedFiles',
  };
  declare savedFiles?: Array<Link>;

  constructor(init: SaveFilesToCloudResultInit = {}) {
    super(init);
    this.savedFiles = init.savedFiles;
  }
}
