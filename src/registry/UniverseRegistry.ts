export class UniverseRegistry {
  private readonly items = new Map<string, unknown>();

  register(id: string, value: unknown) {
    this.items.set(id, value);
  }

  get<T>(id: string): T {
    return this.items.get(id) as T;
  }

  has(id: string): boolean {
    return this.items.has(id);
  }

  remove(id: string) {
    this.items.delete(id);
  }
}
