export const LIMITS = {
  title: { min: 2, max: 50 },
  content: { min: 2, max: 500 },
  name: { min: 2, max: 25 },
  username: { min: 8, max: 25 },
  password: { min: 8, max: 50 },
  age: { min: 14, max: 100 },
} as const;
