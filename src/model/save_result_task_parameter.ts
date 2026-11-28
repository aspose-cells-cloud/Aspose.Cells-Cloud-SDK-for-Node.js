// Generated from aspose.cells.cloud.specification.json - do not edit.
import TaskParameter, { TaskParameterInit } from './task_parameter.js';
import type ResultDestination from './result_destination.js';

/**
 * SaveResultTaskParameter
 *
 * Represents save result task parameter.
 */
export interface SaveResultTaskParameterInit extends TaskParameterInit {
  /** Represents result data source. */
  resultSource?: string;
  /** Represents result destination data. */
  resultDestination?: ResultDestination;
}

export default class SaveResultTaskParameter extends TaskParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    resultSource: 'ResultSource',
    resultDestination: 'ResultDestination',
  };
  declare resultSource?: string;
  declare resultDestination?: ResultDestination;

  constructor(init: SaveResultTaskParameterInit = {}) {
    super(init);
    this.resultSource = init.resultSource;
    this.resultDestination = init.resultDestination;
  }
}
