// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Protection
 *
 * Represents the various types of protection options available for a worksheet.
 */
export interface ProtectionInit {
  /** Represents if the deletion of columns is allowed on a protected worksheet. */
  allowDeletingColumn?: boolean;
  /** Represents if the deletion of rows is allowed on a protected worksheet. */
  allowDeletingRow?: boolean;
  /** Represents if the user is allowed to make use of an AutoFilter that was created before the sheet was protected. */
  allowFiltering?: boolean;
  /** Represents if the formatting of cells is allowed on a protected worksheet. */
  allowFormattingCell?: boolean;
  /** Represents if the formatting of columns is allowed on a protected worksheet */
  allowFormattingColumn?: boolean;
  /** Represents if the formatting of rows is allowed on a protected worksheet */
  allowFormattingRow?: boolean;
  /** Represents if the insertion of columns is allowed on a protected worksheet */
  allowInsertingColumn?: boolean;
  /** Represents if the insertion of hyperlinks is allowed on a protected worksheet */
  allowInsertingHyperlink?: boolean;
  /** Represents if the insertion of rows is allowed on a protected worksheet */
  allowInsertingRow?: boolean;
  /** Represents if the sorting option is allowed on a protected worksheet. */
  allowSorting?: boolean;
  /** Represents if the user is allowed to manipulate pivot tables on a protected worksheet. */
  allowUsingPivotTable?: boolean;
  /** Represents if the user is allowed to edit contents of locked cells on a protected worksheet. */
  allowEditingContent?: boolean;
  /** Represents if the user is allowed to manipulate drawing objects on a protected worksheet. */
  allowEditingObject?: boolean;
  /** Represents if the user is allowed to edit scenarios on a protected worksheet. */
  allowEditingScenario?: boolean;
  /** Represents the password to protect the worksheet. */
  password?: string;
  /** Represents if the user is allowed to select locked cells on a protected worksheet. */
  allowSelectingLockedCell?: boolean;
  /** Represents if the user is allowed to select unlocked cells on a protected worksheet. */
  allowSelectingUnlockedCell?: boolean;
}

export default class Protection extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    allowDeletingColumn: 'AllowDeletingColumn',
    allowDeletingRow: 'AllowDeletingRow',
    allowFiltering: 'AllowFiltering',
    allowFormattingCell: 'AllowFormattingCell',
    allowFormattingColumn: 'AllowFormattingColumn',
    allowFormattingRow: 'AllowFormattingRow',
    allowInsertingColumn: 'AllowInsertingColumn',
    allowInsertingHyperlink: 'AllowInsertingHyperlink',
    allowInsertingRow: 'AllowInsertingRow',
    allowSorting: 'AllowSorting',
    allowUsingPivotTable: 'AllowUsingPivotTable',
    allowEditingContent: 'AllowEditingContent',
    allowEditingObject: 'AllowEditingObject',
    allowEditingScenario: 'AllowEditingScenario',
    password: 'Password',
    allowSelectingLockedCell: 'AllowSelectingLockedCell',
    allowSelectingUnlockedCell: 'AllowSelectingUnlockedCell',
  };
  declare allowDeletingColumn?: boolean;
  declare allowDeletingRow?: boolean;
  declare allowFiltering?: boolean;
  declare allowFormattingCell?: boolean;
  declare allowFormattingColumn?: boolean;
  declare allowFormattingRow?: boolean;
  declare allowInsertingColumn?: boolean;
  declare allowInsertingHyperlink?: boolean;
  declare allowInsertingRow?: boolean;
  declare allowSorting?: boolean;
  declare allowUsingPivotTable?: boolean;
  declare allowEditingContent?: boolean;
  declare allowEditingObject?: boolean;
  declare allowEditingScenario?: boolean;
  declare password?: string;
  declare allowSelectingLockedCell?: boolean;
  declare allowSelectingUnlockedCell?: boolean;

  constructor(init: ProtectionInit = {}) {
    super();
    this.allowDeletingColumn = init.allowDeletingColumn;
    this.allowDeletingRow = init.allowDeletingRow;
    this.allowFiltering = init.allowFiltering;
    this.allowFormattingCell = init.allowFormattingCell;
    this.allowFormattingColumn = init.allowFormattingColumn;
    this.allowFormattingRow = init.allowFormattingRow;
    this.allowInsertingColumn = init.allowInsertingColumn;
    this.allowInsertingHyperlink = init.allowInsertingHyperlink;
    this.allowInsertingRow = init.allowInsertingRow;
    this.allowSorting = init.allowSorting;
    this.allowUsingPivotTable = init.allowUsingPivotTable;
    this.allowEditingContent = init.allowEditingContent;
    this.allowEditingObject = init.allowEditingObject;
    this.allowEditingScenario = init.allowEditingScenario;
    this.password = init.password;
    this.allowSelectingLockedCell = init.allowSelectingLockedCell;
    this.allowSelectingUnlockedCell = init.allowSelectingUnlockedCell;
  }
}
