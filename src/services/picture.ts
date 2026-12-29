/** An entry whose picture has to be downloaded. `picture` changes when the picture does. */
export type WithPicture<T> = T & {
  picture: string;
  getPicture: () => Promise<Response>;
};
