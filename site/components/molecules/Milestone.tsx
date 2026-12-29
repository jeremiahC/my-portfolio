import Image from "next/image";

/** A roadmap step: its text on one side of the path, its image on the other; the image pops up when the marker arrives. */
export function Milestone({ title, text, image, alt }: { title: string; text: string; image: string; alt: string }) {
  return (
    <li className="milestone">
      <div className="milestone__text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <figure className="milestone__img">
        <Image src={image} alt={alt} width={640} height={479} sizes="260px" />
      </figure>
    </li>
  );
}
