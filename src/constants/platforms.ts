export interface Platform {
  id: string
  name: string
  icon: string
  color: string
  maxCharacters: number
}

export const PLATFORMS: Platform[] = [
  {
    id: 'twitter',
    name: 'Twitter (X)',
    icon: 'X',
    color: '#1DA1F2',
    maxCharacters: 280,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'in',
    color: '#0A66C2',
    maxCharacters: 3000,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: 'camera',
    color: '#E4405F',
    maxCharacters: 2200,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: 'f',
    color: '#1877F2',
    maxCharacters: 63206,
  },
]
