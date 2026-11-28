// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type PasteOptions from './paste_options.js';
import type Range from './range.js';

/**
 * RangeCopyRequest
 *
 * Indicates range copy request
 */
export interface RangeCopyRequestInit {
  /** copydata, copystyle, copyto, copyvalue. */
  operate?: string;
  /** Source range. */
  source?: Range;
  /** Target range. */
  target?: Range;
  targetWorkbook?: string;
  /** Represents the paste special options. */
  pasteOptions?: PasteOptions;
}

export default class RangeCopyRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    operate: 'Operate',
    source: 'Source',
    target: 'Target',
    targetWorkbook: 'TargetWorkbook',
    pasteOptions: 'PasteOptions',
  };
  declare operate?: string;
  declare source?: Range;
  declare target?: Range;
  declare targetWorkbook?: string;
  declare pasteOptions?: PasteOptions;

  constructor(init: RangeCopyRequestInit = {}) {
    super();
    this.operate = init.operate;
    this.source = init.source;
    this.target = init.target;
    this.targetWorkbook = init.targetWorkbook;
    this.pasteOptions = init.pasteOptions;
  }
}
