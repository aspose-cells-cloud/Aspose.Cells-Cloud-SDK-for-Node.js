// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * AnalyzedColumnDescription
 *
 * Represents description of analyzed column.
 */
export interface AnalyzedColumnDescriptionInit {
  /** Column index. */
  index?: number;
  /** The true position index value of the column. */
  columnIndex?: number;
  /** This class has a public property "Title" of type string with a default value of an empty string. */
  title?: string;
  /** When the repetition rate is high, can it be viewed as a group display? */
  repetitionRate?: number;
  /** The column type is identified, and the attributes of the column are determined after data analysis. */
  columnDataDataType?: string;
  numberCategoryType?: string;
  textCategoryType?: string;
  styleNumber?: number;
  /** Column data exception description. */
  columnDataExceptionDescription?: string;
}

export default class AnalyzedColumnDescription extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    index: 'Index',
    columnIndex: 'ColumnIndex',
    title: 'Title',
    repetitionRate: 'RepetitionRate',
    columnDataDataType: 'ColumnDataDataType',
    numberCategoryType: 'NumberCategoryType',
    textCategoryType: 'TextCategoryType',
    styleNumber: 'StyleNumber',
    columnDataExceptionDescription: 'columnDataExceptionDescription',
  };
  declare index?: number;
  declare columnIndex?: number;
  declare title?: string;
  declare repetitionRate?: number;
  declare columnDataDataType?: string;
  declare numberCategoryType?: string;
  declare textCategoryType?: string;
  declare styleNumber?: number;
  declare columnDataExceptionDescription?: string;

  constructor(init: AnalyzedColumnDescriptionInit = {}) {
    super();
    this.index = init.index;
    this.columnIndex = init.columnIndex;
    this.title = init.title;
    this.repetitionRate = init.repetitionRate;
    this.columnDataDataType = init.columnDataDataType;
    this.numberCategoryType = init.numberCategoryType;
    this.textCategoryType = init.textCategoryType;
    this.styleNumber = init.styleNumber;
    this.columnDataExceptionDescription = init.columnDataExceptionDescription;
  }
}
