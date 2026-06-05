export interface Segue {
  id: string;
  from: string;
  to: string;
  condition?: () => boolean;
}

export class SegueEngine {

  private segues: Segue[] = [];

  register(segue: Segue) {
    this.segues.push(segue);
  }

  next(current: string) {

    for (const segue of this.segues) {

      if (segue.from !== current) {
        continue;
      }

      if (
        !segue.condition ||
        segue.condition()
      ) {
        return segue.to;
      }
    }

    return current;
  }
}
