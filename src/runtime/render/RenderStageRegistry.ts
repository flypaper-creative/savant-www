export interface RenderStage {

  id:string;

  order:number;

  enabled:boolean;
}

export class RenderStageRegistry {

  private readonly stages =
    new Map<
      string,
      RenderStage
    >();

  register(
    stage:RenderStage
  ) {
    this.stages.set(
      stage.id,
      stage
    );
  }

  all() {
    return [
      ...this.stages.values()
    ].sort(
      (
        a,
        b
      ) =>
        a.order - b.order
    );
  }
}
