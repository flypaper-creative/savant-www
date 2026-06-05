import {
SceneRenderer
}
from './SceneRenderer';

export class UniverseRenderer {

  private scenes =
  new SceneRenderer();

  initialize(){

    this.scenes.initialize();

  }

  update(){

    this.scenes.update();

  }

  render(){

    this.scenes.render();

  }

}
