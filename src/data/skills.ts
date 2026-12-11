export type Skill = {
  name: string
  // src/icons/devicon/ にある SVG のファイル名（拡張子なし）。https://devicon.dev/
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
      { name: 'C', icon: 'c-original' },
      { name: 'C++', icon: 'cplusplus-plain' },
      { name: 'C#', icon: 'csharp-plain' },
      { name: 'Java', icon: 'java-plain' },
      { name: 'Kotlin', icon: 'kotlin-plain' },
      { name: 'Python', icon: 'python-plain' },
      { name: 'JavaScript', icon: 'javascript-plain' },
      { name: 'TypeScript', icon: 'typescript-plain' },
      { name: 'Go', icon: 'go-plain' },
    ]
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      { name: 'Unity', icon: 'unity-plain' },
      { name: 'Vue.js', icon: 'vuejs-plain' },
      { name: 'React', icon: 'react-original' },
      { name: 'Next.js', icon: 'nextjs-plain' },
      { name: 'MUI', icon: 'materialui-plain' },
      { name: 'wxPython', icon: 'python-plain' },
      { name: 'OpenCV', icon: 'opencv-plain' },
    ]
  },
  {
    title: 'Testing & UI Docs',
    items: [
      { name: 'Vitest', icon: 'vitest-plain' },
      { name: 'Storybook', icon: 'storybook-plain' },
    ]
  },
  {
    title: 'Cloud & Infrastructure',
    items: [
      { name: 'Firebase', icon: 'firebase-plain' },
      { name: 'Azure', icon: 'azure-plain' },
      { name: 'AWS', icon: 'amazonwebservices-plain' },
      { name: 'AWS IoT', icon: 'amazonwebservices-plain' },
      { name: 'Terraform', icon: 'terraform-plain' },
      { name: 'Linux', icon: 'linux-plain' },
      { name: 'Ubuntu', icon: 'ubuntu-plain' },
      { name: 'Raspberry Pi', icon: 'raspberrypi-plain' },
    ]
  }
]
