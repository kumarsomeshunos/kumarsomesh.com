// The data files are edited by hand, so a mistake should name the file it is in.

export function requireFields<T>(entry: T, fields: (keyof T)[], place: string) {
  for (const field of fields) {
    if (!entry[field]) {
      throw new Error(`data/${place} needs "${String(field)}"`);
    }
  }
}

export function checkList<T>(file: string, entries: T[], fields: (keyof T)[]) {
  entries.forEach((entry, index) =>
    requireFields(entry, fields, `${file}, entry ${index + 1}`),
  );
  return entries;
}
