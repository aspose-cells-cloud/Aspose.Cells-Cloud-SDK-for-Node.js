// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type ImageOrPrintOptions from './image_or_print_options.js';
import type PageSetup from './page_setup.js';
import type Range from './range.js';

/**
 * RangeConvertRequest
 *
 * Indicates range copy request
 */
export interface RangeConvertRequestInit {
  /** Source range. */
  source?: Range;
  /** Target range. */
  imageType?: string;
  /** Represents the paste special options. */
  imageOrPrintOptions?: ImageOrPrintOptions;
  pageSetup?: PageSetup;
}

export default class RangeConvertRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    source: 'Source',
    imageType: 'ImageType',
    imageOrPrintOptions: 'ImageOrPrintOptions',
    pageSetup: 'PageSetup',
  };
  declare source?: Range;
  declare imageType?: string;
  declare imageOrPrintOptions?: ImageOrPrintOptions;
  declare pageSetup?: PageSetup;

  constructor(init: RangeConvertRequestInit = {}) {
    super();
    this.source = init.source;
    this.imageType = init.imageType;
    this.imageOrPrintOptions = init.imageOrPrintOptions;
    this.pageSetup = init.pageSetup;
  }
}
