export function createLingoClient() {
  // placeholder: return null to indicate no key configured
  const key = process.env.LINGO_API_KEY || null;
  if (!key) {
    return null;
  }
  // Replace with real Lingo SDK init if available
  return {
    async localizeObject(obj, opts) {
      return obj;
    }
  };
}
