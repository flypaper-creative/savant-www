export function addressOf(
  ...parts:string[]
){

  return parts.join(
    "::"
  );

}
