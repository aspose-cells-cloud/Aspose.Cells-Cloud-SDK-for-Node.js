// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * RemoveCharactersByPosition
 *
 * Specifies which characters to remove based on their position within the text.
 */
export interface RemoveCharactersByPositionInit {
  theFirstNCharacters?: number;
  theLastNCharacters?: number;
  allCharactersBeforeText?: string;
  allCharactersAfterText?: string;
}

export default class RemoveCharactersByPosition extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    theFirstNCharacters: 'TheFirstNCharacters',
    theLastNCharacters: 'TheLastNCharacters',
    allCharactersBeforeText: 'AllCharactersBeforeText',
    allCharactersAfterText: 'AllCharactersAfterText',
  };
  declare theFirstNCharacters?: number;
  declare theLastNCharacters?: number;
  declare allCharactersBeforeText?: string;
  declare allCharactersAfterText?: string;

  constructor(init: RemoveCharactersByPositionInit = {}) {
    super();
    this.theFirstNCharacters = init.theFirstNCharacters;
    this.theLastNCharacters = init.theLastNCharacters;
    this.allCharactersBeforeText = init.allCharactersBeforeText;
    this.allCharactersAfterText = init.allCharactersAfterText;
  }
}
