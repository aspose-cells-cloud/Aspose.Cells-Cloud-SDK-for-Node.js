// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ProtectSheetParameter
 *
 * Class Summary: The features discussed include natural language processing, image recognition, data visualization, clustering, regression, classification, and recommendation systems.
 */
export interface ProtectSheetParameterInit {
  /** Property Summary: Defines a public string property for the ProtectionType. */
  protectionType?: string;
  password?: string;
  allowEditArea?: Array<string>;
  allowDeletingColumn?: string;
  allowDeletingRow?: string;
  allowFiltering?: string;
  allowFormattingCell?: string;
  allowFormattingColumn?: string;
  allowFormattingRow?: string;
  allowInsertingColumn?: string;
  allowInsertingHyperlink?: string;
  allowInsertingRow?: string;
  allowSelectingLockedCell?: string;
  allowSelectingUnlockedCell?: string;
  allowSorting?: string;
  allowUsingPivotTable?: string;
}

export default class ProtectSheetParameter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    protectionType: 'ProtectionType',
    password: 'Password',
    allowEditArea: 'AllowEditArea',
    allowDeletingColumn: 'AllowDeletingColumn',
    allowDeletingRow: 'AllowDeletingRow',
    allowFiltering: 'AllowFiltering',
    allowFormattingCell: 'AllowFormattingCell',
    allowFormattingColumn: 'AllowFormattingColumn',
    allowFormattingRow: 'AllowFormattingRow',
    allowInsertingColumn: 'AllowInsertingColumn',
    allowInsertingHyperlink: 'AllowInsertingHyperlink',
    allowInsertingRow: 'AllowInsertingRow',
    allowSelectingLockedCell: 'AllowSelectingLockedCell',
    allowSelectingUnlockedCell: 'AllowSelectingUnlockedCell',
    allowSorting: 'AllowSorting',
    allowUsingPivotTable: 'AllowUsingPivotTable',
  };
  declare protectionType?: string;
  declare password?: string;
  declare allowEditArea?: Array<string>;
  declare allowDeletingColumn?: string;
  declare allowDeletingRow?: string;
  declare allowFiltering?: string;
  declare allowFormattingCell?: string;
  declare allowFormattingColumn?: string;
  declare allowFormattingRow?: string;
  declare allowInsertingColumn?: string;
  declare allowInsertingHyperlink?: string;
  declare allowInsertingRow?: string;
  declare allowSelectingLockedCell?: string;
  declare allowSelectingUnlockedCell?: string;
  declare allowSorting?: string;
  declare allowUsingPivotTable?: string;

  constructor(init: ProtectSheetParameterInit = {}) {
    super();
    this.protectionType = init.protectionType;
    this.password = init.password;
    this.allowEditArea = init.allowEditArea;
    this.allowDeletingColumn = init.allowDeletingColumn;
    this.allowDeletingRow = init.allowDeletingRow;
    this.allowFiltering = init.allowFiltering;
    this.allowFormattingCell = init.allowFormattingCell;
    this.allowFormattingColumn = init.allowFormattingColumn;
    this.allowFormattingRow = init.allowFormattingRow;
    this.allowInsertingColumn = init.allowInsertingColumn;
    this.allowInsertingHyperlink = init.allowInsertingHyperlink;
    this.allowInsertingRow = init.allowInsertingRow;
    this.allowSelectingLockedCell = init.allowSelectingLockedCell;
    this.allowSelectingUnlockedCell = init.allowSelectingUnlockedCell;
    this.allowSorting = init.allowSorting;
    this.allowUsingPivotTable = init.allowUsingPivotTable;
  }
}
