export type Project = {
  title: string
  description: string[]
  tags: string[]
  link: string
}

export const projects: Project[] = [
  {
    title: 'Bird',
    description: [
      'FlappyBird風のゲーム',
      'Defoldで作成'
    ],
    tags: ['Game', 'Defold'],
    link: 'https://github.com/kou256/Bird'
  },
  {
    title: 'MazeVisualizer',
    description: [
      '暇つぶしに迷路生成アルゴリズムの可視化したもの',
      'C#で作成'
    ],
    tags: ['Algorithm', 'C#', 'Visualization'],
    link: 'https://github.com/kou256/MazeVisualizer'
  },
  {
    title: 'SNAKE-GAME',
    description: [
      'Classic snake game',
      'Built with Python'
    ],
    tags: ['Game', 'Python'],
    link: 'https://github.com/kou256/SNAKE-GAME'
  }
]
