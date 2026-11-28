// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type AppliedStep from './applied_step.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type LoadData from './load_data.js';

/**
 * DataTransformationRequest
 *
 * Data Transformation Request
 */
export interface DataTransformationRequestInit {
  /** Indicates the source of the mount data. */
  fileInfo?: FileInfo;
  /** Indicates the source of the mount data. */
  dataSource?: DataSource;
  /** Indicates load data. */
  loadData?: LoadData;
  /** Indicates applied step list. */
  appliedSteps?: Array<AppliedStep>;
  /** This class has a property named "Region" of type string with both a getter and a setter. */
  region?: string;
  /** Indicates output format */
  outFormat?: string;
}

export default class DataTransformationRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fileInfo: 'FileInfo',
    dataSource: 'DataSource',
    loadData: 'LoadData',
    appliedSteps: 'AppliedSteps',
    region: 'Region',
    outFormat: 'OutFormat',
  };
  declare fileInfo?: FileInfo;
  declare dataSource?: DataSource;
  declare loadData?: LoadData;
  declare appliedSteps?: Array<AppliedStep>;
  declare region?: string;
  declare outFormat?: string;

  constructor(init: DataTransformationRequestInit = {}) {
    super();
    this.fileInfo = init.fileInfo;
    this.dataSource = init.dataSource;
    this.loadData = init.loadData;
    this.appliedSteps = init.appliedSteps;
    this.region = init.region;
    this.outFormat = init.outFormat;
  }
}
