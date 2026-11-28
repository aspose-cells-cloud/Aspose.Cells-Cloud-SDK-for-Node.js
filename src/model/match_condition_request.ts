// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * MatchConditionRequest
 *
 * Indicates the match condition that needs to be processed for the file name.
 */
export interface MatchConditionRequestInit {
  /** Regex Pattern. */
  regexPattern?: string;
  /** Name list. */
  fullMatchConditions?: Array<string>;
}

export default class MatchConditionRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    regexPattern: 'RegexPattern',
    fullMatchConditions: 'FullMatchConditions',
  };
  declare regexPattern?: string;
  declare fullMatchConditions?: Array<string>;

  constructor(init: MatchConditionRequestInit = {}) {
    super();
    this.regexPattern = init.regexPattern;
    this.fullMatchConditions = init.fullMatchConditions;
  }
}
