// Generated from aspose.cells.cloud.specification.json - do not edit.
import SaveOptions, { SaveOptionsInit } from './save_options.js';
import type CellArea from './cell_area.js';

/**
 * SqlScriptSaveOptions
 *
 * Represents the options of saving .sql file.
 */
export interface SqlScriptSaveOptionsInit extends SaveOptionsInit {
  checkIfTableExists?: boolean;
  columnTypeMap?: string;
  checkAllDataForColumnType?: boolean;
  addBlankLineBetweenRows?: boolean;
  separator?: string;
  operatorType?: string;
  primaryKey?: number;
  createTable?: boolean;
  idName?: string;
  startId?: number;
  tableName?: string;
  exportAsString?: boolean;
  exportArea?: CellArea;
  hasHeaderRow?: boolean;
}

export default class SqlScriptSaveOptions extends SaveOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    checkIfTableExists: 'CheckIfTableExists',
    columnTypeMap: 'ColumnTypeMap',
    checkAllDataForColumnType: 'CheckAllDataForColumnType',
    addBlankLineBetweenRows: 'AddBlankLineBetweenRows',
    separator: 'Separator',
    operatorType: 'OperatorType',
    primaryKey: 'PrimaryKey',
    createTable: 'CreateTable',
    idName: 'IdName',
    startId: 'StartId',
    tableName: 'TableName',
    exportAsString: 'ExportAsString',
    exportArea: 'ExportArea',
    hasHeaderRow: 'HasHeaderRow',
  };
  declare checkIfTableExists?: boolean;
  declare columnTypeMap?: string;
  declare checkAllDataForColumnType?: boolean;
  declare addBlankLineBetweenRows?: boolean;
  declare separator?: string;
  declare operatorType?: string;
  declare primaryKey?: number;
  declare createTable?: boolean;
  declare idName?: string;
  declare startId?: number;
  declare tableName?: string;
  declare exportAsString?: boolean;
  declare exportArea?: CellArea;
  declare hasHeaderRow?: boolean;

  constructor(init: SqlScriptSaveOptionsInit = {}) {
    super(init);
    this.checkIfTableExists = init.checkIfTableExists;
    this.columnTypeMap = init.columnTypeMap;
    this.checkAllDataForColumnType = init.checkAllDataForColumnType;
    this.addBlankLineBetweenRows = init.addBlankLineBetweenRows;
    this.separator = init.separator;
    this.operatorType = init.operatorType;
    this.primaryKey = init.primaryKey;
    this.createTable = init.createTable;
    this.idName = init.idName;
    this.startId = init.startId;
    this.tableName = init.tableName;
    this.exportAsString = init.exportAsString;
    this.exportArea = init.exportArea;
    this.hasHeaderRow = init.hasHeaderRow;
  }
}
