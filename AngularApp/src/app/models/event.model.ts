// Describes a full Event object returned from the API
export interface EventModel {
  eventId: string;
  eventName: string;
  eventCategory: string;
  categoryId: string;
  eventDate: string;
  description: string;
  status: string;
}

// Used when creating or updating an event (sent to API)
export interface EventFormModel {
  eventName: string;
  categoryId: string;
  eventDate: string;
  description: string;
  status: string;
}

// Describes a Category object
export interface CategoryModel {
  id: string;
  categoryName: string;
}