// Generated from aspose.cells.cloud.specification.json - do not edit.
import ImportOption, { ImportOptionInit } from './import_option.js';
import type CustomParserConfig from './custom_parser_config.js';

/**
 * ImportCSVDataOption
 *
 * I'm happy to help! Could you please provide me with the features you would like me to summarize into a class summary?
 */
export interface ImportCSVDataOptionInit extends ImportOptionInit {
  /** A property named SeparatorString of type string that can be accessed and modified publicly. */
  separatorString?: string;
  convertNumericData?: boolean;
  firstRow?: number;
  firstColumn?: number;
  sourceFile?: string;
  customParsers?: Array<CustomParserConfig>;
}

export default class ImportCSVDataOption extends ImportOption {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    separatorString: 'SeparatorString',
    convertNumericData: 'ConvertNumericData',
    firstRow: 'FirstRow',
    firstColumn: 'FirstColumn',
    sourceFile: 'SourceFile',
    customParsers: 'CustomParsers',
  };
  declare separatorString?: string;
  declare convertNumericData?: boolean;
  declare firstRow?: number;
  declare firstColumn?: number;
  declare sourceFile?: string;
  declare customParsers?: Array<CustomParserConfig>;

  constructor(init: ImportCSVDataOptionInit = {}) {
    super(init);
    this.separatorString = init.separatorString;
    this.convertNumericData = init.convertNumericData;
    this.firstRow = init.firstRow;
    this.firstColumn = init.firstColumn;
    this.sourceFile = init.sourceFile;
    this.customParsers = init.customParsers;
  }
}
