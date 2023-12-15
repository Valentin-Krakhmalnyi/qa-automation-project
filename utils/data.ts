function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomEmail(domain = 'example.com'): string {
  const user = `user${randInt(1000, 9999)}_${Date.now().toString(36)}`;
  return `${user}@${domain}`;
}

export function randomUser() {
  const n = ['Alex', 'Sam', 'Ira', 'Lee'][randInt(0, 3)];
  const s = ['Brown', 'Ng', 'Ivanov', 'Patel'][randInt(0, 3)];
  return { firstName: n, lastName: s, email: randomEmail() };
}
