// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * PageSection
 *
 * Class summary: Includes interactive discussions, group projects, guest speakers, and practical applications of course material.
 */
export interface PageSectionInit {
  /** 0,1,2 left , middle ,right */
  section?: number;
  /** page context script */
  context?: string;
  /** A property named "Picture" with both getter and setter methods of type string is defined. */
  picture?: string;
  /** fisrt page context script */
  fisrtPageContext?: string;
  /** Even page context script */
  evenPageContext?: string;
}

export default class PageSection extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    section: 'Section',
    context: 'Context',
    picture: 'Picture',
    fisrtPageContext: 'FisrtPageContext',
    evenPageContext: 'EvenPageContext',
  };
  declare section?: number;
  declare context?: string;
  declare picture?: string;
  declare fisrtPageContext?: string;
  declare evenPageContext?: string;

  constructor(init: PageSectionInit = {}) {
    super();
    this.section = init.section;
    this.context = init.context;
    this.picture = init.picture;
    this.fisrtPageContext = init.fisrtPageContext;
    this.evenPageContext = init.evenPageContext;
  }
}
