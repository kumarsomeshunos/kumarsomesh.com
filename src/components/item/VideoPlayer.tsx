"use client";

import type { StaticImageData } from "next/image";
import { useState } from "react";
import { photoSizes } from "@/lib/photo-sizes";
import { Photo } from "../shared/Photo";
import styles from "./VideoPlayer.module.css";

type Props = { id: string; title: string; image: StaticImageData; label: string };

/**
 * A video's picture, which turns into YouTube's player when pressed. Until then nothing
 * is asked of YouTube, so the page stays fast. Without JavaScript it is a link.
 */
export function VideoPlayer({ id, title, image, label }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className={styles.player}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <a
      className={styles.poster}
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      aria-label={`${label}: ${title}`}
      onClick={(event) => {
        // Pressed with a key held down, it opens YouTube in a new tab as usual.
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        setPlaying(true);
      }}
    >
      <Photo src={image} alt="" sizes={photoSizes.article} preload />
      <span className={styles.button} />
    </a>
  );
}
