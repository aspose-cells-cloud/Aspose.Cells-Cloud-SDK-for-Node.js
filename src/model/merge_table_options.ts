// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CombinationSourceData from './combination_source_data.js';
import type DataOutputLocation from './data_output_location.js';

/**
 * MergeTableOptions
 */
export interface MergeTableOptionsInit {
  mainTable?: CombinationSourceData;
  secondaryTable?: CombinationSourceData;
  dataMergeType?: string;
  overwriteMainTable?: boolean;
  syncDataToTargetWorkbook?: boolean;
  mergedDataToPosition?: DataOutputLocation;
}

export default class MergeTableOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    mainTable: 'MainTable',
    secondaryTable: 'SecondaryTable',
    dataMergeType: 'DataMergeType',
    overwriteMainTable: 'OverwriteMainTable',
    syncDataToTargetWorkbook: 'SyncDataToTargetWorkbook',
    mergedDataToPosition: 'MergedDataToPosition',
  };
  declare mainTable?: CombinationSourceData;
  declare secondaryTable?: CombinationSourceData;
  declare dataMergeType?: string;
  declare overwriteMainTable?: boolean;
  declare syncDataToTargetWorkbook?: boolean;
  declare mergedDataToPosition?: DataOutputLocation;

  constructor(init: MergeTableOptionsInit = {}) {
    super();
    this.mainTable = init.mainTable;
    this.secondaryTable = init.secondaryTable;
    this.dataMergeType = init.dataMergeType;
    this.overwriteMainTable = init.overwriteMainTable;
    this.syncDataToTargetWorkbook = init.syncDataToTargetWorkbook;
    this.mergedDataToPosition = init.mergedDataToPosition;
  }
}
