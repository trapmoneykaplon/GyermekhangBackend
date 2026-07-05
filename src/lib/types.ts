export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  is_online: boolean;
  online_link: string | null;
  description: string;
  created_at: string;
}

export type EventInsert = Omit<Event, 'id' | 'created_at'>;

export interface Subscriber {
  id: string;
  event_id: string;
  name: string;
  email: string;
  subscribed_at: string;
}

export type SubscriberInsert = Omit<Subscriber, 'id' | 'subscribed_at'>;

export interface Database {
  public: {
    Tables: {
      events: {
        Row: Event;
        Insert: EventInsert & { id?: string; created_at?: string };
        Update: Partial<EventInsert>;
      };
      subscribers: {
        Row: Subscriber;
        Insert: SubscriberInsert & { id?: string; subscribed_at?: string };
        Update: Partial<SubscriberInsert>;
      };
    };
  };
}
