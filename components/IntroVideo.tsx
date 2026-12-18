"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { PlayIcon } from "./icons";

/** Round paper play button that opens the intro video. No autoplay with sound. */
export function IntroVideo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { video: src, captions, still, videoLabel } = site.hero;

  const close = () => {
    video.current?.pause();
    dialog.current?.close();
  };

  return (
    <div className="play">
      <button
        type="button"
        aria-label={src ? "Play intro video" : "Play intro video (placeholder)"}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <PlayIcon />
      </button>
      <span className="play__caption">{videoLabel}</span>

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
            [Placeholder: your 60 to 90 second intro video, 16:9, captions on.]
          </div>
        )}
        <div className="video-dialog__bar">
          <p>{videoLabel}</p>
          <button type="button" className="video-dialog__close" onClick={close}>
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}
