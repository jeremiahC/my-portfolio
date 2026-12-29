"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholder";
import { PlayIcon } from "@/components/atoms/icons";

/**
 * The intro video as a framed 16:9 still with a round paper play button
 * (rules 7b). Opens a dialog with controls; no autoplay with sound.
 */
export function IntroVideo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { video: src, captions, still, videoLabel } = site.hero;

  const close = () => {
    video.current?.pause();
    dialog.current?.close();
  };

  return (
    <figure className="video-frame">
      {still ? (
        <Image
          className="video-frame__still"
          src={still}
          alt="Jeremiah at his desk, a still from his intro video"
          fill
          priority
          sizes="(max-width: 860px) 100vw, 60vw"
        />
      ) : (
        showPlaceholders && <span className="video-frame__tag">[Placeholder: still from your intro video]</span>
      )}
      <div className="play">
        <button
          type="button"
          aria-label="Play intro video"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <PlayIcon />
        </button>
        <span className="play__caption">{videoLabel}</span>
      </div>

      <dialog
        ref={dialog}
        className="video-dialog on-ink"
        aria-label="Intro video"
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === dialog.current && close()}
      >
        {src ? (
          <video ref={video} controls playsInline preload="none" poster={still || undefined}>
            <source src={src} />
            {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
          </video>
        ) : (
          <div className="video-dialog__empty">
            {showPlaceholders ? "[Placeholder: your 60 to 90 second intro video, 16:9, captions on.]" : "The intro video is coming soon."}
          </div>
        )}
        <div className="video-dialog__bar">
          <p>{videoLabel}</p>
          <button type="button" className="video-dialog__close" onClick={close}>
            Close
          </button>
        </div>
      </dialog>
    </figure>
  );
}
