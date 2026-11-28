// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CopyOptions
 *
 * Represents the copy options.
 */
export interface CopyOptionsInit {
  /** Indicates whether copying column width in unit of characters. */
  columnCharacterWidth?: boolean;
  /** If the formula is not valid for the dest destination, only copy values. */
  copyInvalidFormulasAsValues?: boolean;
  /** Indicates whether copying the names. */
  copyNames?: boolean;
  /** Indicates whether extend ranges when copying the range to adjacent range. */
  extendToAdjacentRange?: boolean;
  /** When copying the range in the same file and the chart refers to the source sheet, False means the copied chart's data source will not be changed. True means the copied chart's data source refers to the destination sheet. */
  referToDestinationSheet?: boolean;
  /** In ms excel, when copying formulas which refer to other worksheets while copying a worksheet to another one, the copied formulas should refer to source workbook. However, for some situations user may need the copied formulas refer to worksheets with the same name in the same workbook, such as when those worksheets have been copied before this copy operation, then this property should be kept as true. */
  referToSheetWithSameName?: boolean;
  copyTheme?: boolean;
}

export default class CopyOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    columnCharacterWidth: 'ColumnCharacterWidth',
    copyInvalidFormulasAsValues: 'CopyInvalidFormulasAsValues',
    copyNames: 'CopyNames',
    extendToAdjacentRange: 'ExtendToAdjacentRange',
    referToDestinationSheet: 'ReferToDestinationSheet',
    referToSheetWithSameName: 'ReferToSheetWithSameName',
    copyTheme: 'CopyTheme',
  };
  declare columnCharacterWidth?: boolean;
  declare copyInvalidFormulasAsValues?: boolean;
  declare copyNames?: boolean;
  declare extendToAdjacentRange?: boolean;
  declare referToDestinationSheet?: boolean;
  declare referToSheetWithSameName?: boolean;
  declare copyTheme?: boolean;

  constructor(init: CopyOptionsInit = {}) {
    super();
    this.columnCharacterWidth = init.columnCharacterWidth;
    this.copyInvalidFormulasAsValues = init.copyInvalidFormulasAsValues;
    this.copyNames = init.copyNames;
    this.extendToAdjacentRange = init.extendToAdjacentRange;
    this.referToDestinationSheet = init.referToDestinationSheet;
    this.referToSheetWithSameName = init.referToSheetWithSameName;
    this.copyTheme = init.copyTheme;
  }
}
