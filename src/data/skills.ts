export type Skill = {
  name: string
  // devicon のクラス名。https://devicon.dev/
  icon: string
}

export type SkillCategory = {
  title: string
  items: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    items: [
      { name: 'C', icon: 'devicon-c-plain' },
      { name: 'C++', icon: 'devicon-cplusplus-plain' },
      { name: 'C#', icon: 'devicon-csharp-plain' },
      { name: 'Java', icon: 'devicon-java-plain' },
      { name: 'Kotlin', icon: 'devicon-kotlin-plain' },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'Go', icon: 'devicon-go-plain' },
    ]
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      { name: 'Unity', icon: 'devicon-unity-plain' },
      { name: 'Vue.js', icon: 'devicon-vuejs-plain' },
      { name: 'React', icon: 'devicon-react-original' },
      { name: 'Next.js', icon: 'devicon-nextjs-plain' },
      { name: 'MUI', icon: 'devicon-materialui-plain' },
      { name: 'wxPython', icon: 'devicon-python-plain' },
      { name: 'OpenCV', icon: 'devicon-opencv-plain' },
    ]
  },
  {
    title: 'Testing & UI Docs',
    items: [
      { name: 'Vitest', icon: 'devicon-vitest-plain' },
      { name: 'Storybook', icon: 'devicon-storybook-plain' },
    ]
  },
  {
    title: 'Cloud & Infrastructure',
    items: [
      { name: 'Firebase', icon: 'devicon-firebase-plain' },
      { name: 'Azure', icon: 'devicon-azure-plain' },
      { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark' },
      { name: 'AWS IoT', icon: 'devicon-amazonwebservices-plain-wordmark' },
      { name: 'Terraform', icon: 'devicon-terraform-plain' },
      { name: 'Linux', icon: 'devicon-linux-plain' },
      { name: 'Ubuntu', icon: 'devicon-ubuntu-plain' },
      { name: 'Raspberry Pi', icon: 'devicon-raspberrypi-line' },
    ]
  }
]
