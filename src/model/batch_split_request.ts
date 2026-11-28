// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type MatchConditionRequest from './match_condition_request.js';
import type SaveOptions from './save_options.js';

/**
 * BatchSplitRequest
 *
 * Class summary: Identifying key features of a statistical dataset and methods for data analysis.
 */
export interface BatchSplitRequestInit {
  /** The directory stores files that need to format conversion. */
  sourceFolder?: string;
  /** Aspose Cloud storage name */
  sourceStorage?: string;
  /** Indicates the match condition that needs to be processed for the file name. */
  matchCondition?: MatchConditionRequest;
  /** Output file format */
  format?: string;
  /** From worksheet index of workbook. */
  fromIndex?: number;
  /** To worksheet index of workbook. */
  toIndex?: number;
  /** The directory that stores files whose format conversion was successful. */
  outFolder?: string;
  /** Aspose Cloud storage name. */
  outStorage?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** Indicates save options. */
  saveOptions?: SaveOptions;
}

export default class BatchSplitRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sourceFolder: 'SourceFolder',
    sourceStorage: 'SourceStorage',
    matchCondition: 'MatchCondition',
    format: 'Format',
    fromIndex: 'FromIndex',
    toIndex: 'ToIndex',
    outFolder: 'OutFolder',
    outStorage: 'OutStorage',
    region: 'Region',
    saveOptions: 'SaveOptions',
  };
  declare sourceFolder?: string;
  declare sourceStorage?: string;
  declare matchCondition?: MatchConditionRequest;
  declare format?: string;
  declare fromIndex?: number;
  declare toIndex?: number;
  declare outFolder?: string;
  declare outStorage?: string;
  declare region?: string;
  declare saveOptions?: SaveOptions;

  constructor(init: BatchSplitRequestInit = {}) {
    super();
    this.sourceFolder = init.sourceFolder;
    this.sourceStorage = init.sourceStorage;
    this.matchCondition = init.matchCondition;
    this.format = init.format;
    this.fromIndex = init.fromIndex;
    this.toIndex = init.toIndex;
    this.outFolder = init.outFolder;
    this.outStorage = init.outStorage;
    this.region = init.region;
    this.saveOptions = init.saveOptions;
  }
}
