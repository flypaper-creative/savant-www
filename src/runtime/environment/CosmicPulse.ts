export class CosmicPulse
{
  public brightness =
  1

  update(
    t:number
  )
  {
    this.brightness =
    1 +
    Math.sin(
      t * 4
    ) *
    0.3
  }
}
