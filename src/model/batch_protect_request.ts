// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type MatchConditionRequest from './match_condition_request.js';

/**
 * BatchProtectRequest
 *
 * Indicates batch protect file request
 */
export interface BatchProtectRequestInit {
  /** The directory stores files that need to format conversion. */
  sourceFolder?: string;
  /** Aspose Cloud storage name */
  sourceStorage?: string;
  /** Indicates the match condition that needs to be processed for the file name. */
  matchCondition?: MatchConditionRequest;
  /** This property defines the protection type of an object. */
  protectionType?: string;
  password?: string;
  /** The directory that stores files whose format conversion was successful. */
  outFolder?: string;
  /** Aspose Cloud storage name. */
  outStorage?: string;
}

export default class BatchProtectRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    sourceFolder: 'SourceFolder',
    sourceStorage: 'SourceStorage',
    matchCondition: 'MatchCondition',
    protectionType: 'ProtectionType',
    password: 'Password',
    outFolder: 'OutFolder',
    outStorage: 'OutStorage',
  };
  declare sourceFolder?: string;
  declare sourceStorage?: string;
  declare matchCondition?: MatchConditionRequest;
  declare protectionType?: string;
  declare password?: string;
  declare outFolder?: string;
  declare outStorage?: string;

  constructor(init: BatchProtectRequestInit = {}) {
    super();
    this.sourceFolder = init.sourceFolder;
    this.sourceStorage = init.sourceStorage;
    this.matchCondition = init.matchCondition;
    this.protectionType = init.protectionType;
    this.password = init.password;
    this.outFolder = init.outFolder;
    this.outStorage = init.outStorage;
  }
}
