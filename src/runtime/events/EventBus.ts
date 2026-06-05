export interface RuntimeEvent {

  id:string;

  type:string;

  source:string;

  timestamp:number;

  payload:unknown;
}

export class EventBus {

  private readonly listeners =
    new Map<
      string,
      Set<(event:RuntimeEvent)=>void>
    >();

  emit(
    event:RuntimeEvent
  ) {
    const handlers =
      this.listeners.get(
        event.type
      );

    if (!handlers) {
      return;
    }

    for (const handler of handlers) {
      handler(event);
    }
  }

  on(
    type:string,
    handler:(event:RuntimeEvent)=>void
  ) {
    if (!this.listeners.has(type)) {
      this.listeners.set(
        type,
        new Set()
      );
    }

    this.listeners
      .get(type)!
      .add(handler);
  }
}
