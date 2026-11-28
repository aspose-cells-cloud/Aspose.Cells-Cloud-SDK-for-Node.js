// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * Link
 *
 * I'm glad to help! Please provide me with the features you would like me to summarize.
 */
export interface LinkInit {
  /** Has a property named Href with the attribute ElementName set to "href". */
  href?: string;
  rel?: string;
  title?: string;
  type?: string;
}

export default class Link extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    href: 'Href',
    rel: 'Rel',
    title: 'Title',
    type: 'Type',
  };
  declare href?: string;
  declare rel?: string;
  declare title?: string;
  declare type?: string;

  constructor(init: LinkInit = {}) {
    super();
    this.href = init.href;
    this.rel = init.rel;
    this.title = init.title;
    this.type = init.type;
  }
}
