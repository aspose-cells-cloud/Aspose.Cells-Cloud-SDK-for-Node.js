// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ResultDestination
 *
 * Represents result destination.
 */
export interface ResultDestinationInit {
  /** Represents destination data type. */
  destinationType?: string;
  /** Represents input file. */
  inputFile?: string;
  /** Represents output file. */
  outputFile?: string;
}

export default class ResultDestination extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    destinationType: 'DestinationType',
    inputFile: 'InputFile',
    outputFile: 'OutputFile',
  };
  declare destinationType?: string;
  declare inputFile?: string;
  declare outputFile?: string;

  constructor(init: ResultDestinationInit = {}) {
    super();
    this.destinationType = init.destinationType;
    this.inputFile = init.inputFile;
    this.outputFile = init.outputFile;
  }
}
