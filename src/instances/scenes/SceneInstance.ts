export interface SceneInstance {

  id:string;

  parent:string;

  segues:string[];

  instances:string[];

}

export const SceneRegistry = [

  {
    id:'boot_scene',
    parent:'timeline_main',
    segues:[
      'boot_to_logo'
    ],
    instances:[
      'logo_instance'
    ]
  },

  {
    id:'logo_scene',
    parent:'timeline_main',
    segues:[
      'logo_to_explosion'
    ],
    instances:[
      'logo_instance',
      'asteroid_cluster'
    ]
  },

  {
    id:'explosion_scene',
    parent:'timeline_main',
    segues:[
      'explosion_to_expansion'
    ],
    instances:[
      'explosion_instance'
    ]
  }

];
