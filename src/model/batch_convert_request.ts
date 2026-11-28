// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type MatchConditionRequest from './match_condition_request.js';
import type SaveOptions from './save_options.js';

/**
 * BatchConvertRequest
 *
 * Indicates batch convert file request
 */
export interface BatchConvertRequestInit {
  /** The directory stores files that need to format conversion. */
  sourceFolder?: string;
  /** Aspose Cloud storage name. */
  sourceStorage?: string;
  /** Indicates the match condition that needs to be processed for the file name. */
  matchCondition?: MatchConditionRequest;
  /** Conversion format. */
  format?: string;
  /** The directory that stores files whose format conversion was successful. */
  outFolder?: string;
  /** Aspose Cloud storage name. */
  outStorage?: string;
  /** The regional settings for workbook. */
  region?: string;
  /** A nullable Boolean property that determines whether the content should be fit to the entire page width on each sheet. */
  pageWideFitOnPerSheet?: boolean;
  pageTallFitOnPerSheet?: boolean;
  /** Indicates save options. */
  saveOptions?: SaveOptions;
}

export default class BatchConvertRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sourceFolder: 'SourceFolder',
    sourceStorage: 'SourceStorage',
    matchCondition: 'MatchCondition',
    format: 'Format',
    outFolder: 'OutFolder',
    outStorage: 'OutStorage',
    region: 'Region',
    pageWideFitOnPerSheet: 'PageWideFitOnPerSheet',
    pageTallFitOnPerSheet: 'PageTallFitOnPerSheet',
    saveOptions: 'SaveOptions',
  };
  declare sourceFolder?: string;
  declare sourceStorage?: string;
  declare matchCondition?: MatchConditionRequest;
  declare format?: string;
  declare outFolder?: string;
  declare outStorage?: string;
  declare region?: string;
  declare pageWideFitOnPerSheet?: boolean;
  declare pageTallFitOnPerSheet?: boolean;
  declare saveOptions?: SaveOptions;

  constructor(init: BatchConvertRequestInit = {}) {
    super();
    this.sourceFolder = init.sourceFolder;
    this.sourceStorage = init.sourceStorage;
    this.matchCondition = init.matchCondition;
    this.format = init.format;
    this.outFolder = init.outFolder;
    this.outStorage = init.outStorage;
    this.region = init.region;
    this.pageWideFitOnPerSheet = init.pageWideFitOnPerSheet;
    this.pageTallFitOnPerSheet = init.pageTallFitOnPerSheet;
    this.saveOptions = init.saveOptions;
  }
}
