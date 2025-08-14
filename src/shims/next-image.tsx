import React from "react";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  priority?: boolean;
};

export default function Image({ src, priority: _priority, ...rest }: ImageProps) {
  return <img src={src as string} {...rest} />;
}
