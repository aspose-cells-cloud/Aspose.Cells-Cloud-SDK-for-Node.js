// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Link from './link.js';

/**
 * LinkElement
 *
 * Class summary: The features include automatic emergency braking, lane keeping assist, adaptive cruise control, blind spot monitoring, and rear cross-traffic alert.
 */
export interface LinkElementInit {
  /** The class has a property named "link" of type Link, which has a public get and set accessors. */
  link?: Link;
}

export default class LinkElement extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'link',
  };
  declare link?: Link;

  constructor(init: LinkElementInit = {}) {
    super();
    this.link = init.link;
  }
}
