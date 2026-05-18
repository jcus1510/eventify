import {Event} from './event.entity';

/**
 * Represents a attendee aggregate in the eventify domain model.
 */
export class Attendee {
  /**
   * The category associated with the attendee.
   * @remarks
   * This is an object reference to the {@link Event} entity. It may be null if not set.
   */
  get category(): Event | null {
    return this._category;
  }

  /**
   * Sets the category associated with the attendee.
   *
   * @param value - The {@link Event} to associate with the attendee.
   */
  set category(value: Event | null) {
    this._category = value;
  }

  /**
   * Unique identifier for the attendee.
   * @defaultValue 0
   */
  private _id: number;

  /**
   * Title of the attendee.
   * @defaultValue ''
   */
  private _title: string;

  /**
   * Description of the attendee.
   * @defaultValue ''
   */
  private _description: string;

  /**
   * Identifier of the category associated with the attendee.
   * @defaultValue 0
   */
  private _categoryId: number;

  /**
   * The category object associated with the attendee, or null if not set.
   * @defaultValue null
   */
  private _category: Event | null;

  /**
   * Creates a new instance of the Attendee class.
   *
   * @param attendee - An object containing optional properties to initialize the attendee.
   * @param attendee.id - The unique identifier for the attendee.
   * @param attendee.title - The title of the attendee.
   * @param attendee.description - The description of the attendee.
   * @param attendee.categoryId - The identifier of the category associated with the attendee.
   */
  constructor(attendee: { id: number; title: string; description: string; categoryId: number; category?: Event | null }) {
    this._id = attendee.id;
    this._title = attendee.title;
    this._description = attendee.description;
    this._categoryId = attendee.categoryId;
    this._category = attendee.category ?? null;
  }

  /**
   * Gets the attendee id.
   * @returns The unique identifier for the attendee.
   */
  get id(): number {
    return this._id;
  }

  /**
   * Sets the attendee id.
   * @param value - The unique identifier to set for the attendee.
   */
  set id(value: number) {
    this._id = value;
  }

  /**
   * Gets the attendee title.
   * @returns The title of the attendee.
   */
  get title(): string {
    return this._title;
  }

  /**
   * Sets the attendee title.
   * @param value - The title to set for the attendee.
   */
  set title(value: string) {
    this._title = value;
  }

  /**
   * Gets the attendee description.
   * @returns The description of the attendee.
   */
  get description(): string {
    return this._description;
  }

  /**
   * Sets the attendee description.
   * @param value - The description to set for the attendee.
   */
  set description(value: string) {
    this._description = value;
  }

  /**
   * Gets the category id associated with the attendee.
   * @returns The identifier of the category.
   */
  get categoryId(): number {
    return this._categoryId;
  }

  /**
   * Sets the category id associated with the attendee.
   * @param value - The identifier of the category to associate with the attendee.
   */
  set categoryId(value: number) {
    this._categoryId = value;
  }
}
