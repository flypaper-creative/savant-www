export const ShardHierarchy = {

  shard_00: {
    name: 'atom',
    children: ['shard_0']
  },

  shard_0: {
    name: 'molecule',
    children: ['shard_1']
  },

  shard_1: {
    name: 'cell',
    children: ['shard_2']
  },

  shard_2: {
    name: 'organ'
  },

  shard_3: {
    name: 'system'
  },

  shard_4: {
    name: 'entity'
  },

  shard_5: {
    name: 'scene'
  },

  shard_6: {
    name: 'sequence'
  },

  shard_7: {
    name: 'timeline'
  },

  shard_8: {
    name: 'universe'
  }

};
